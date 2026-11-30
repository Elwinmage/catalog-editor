"""The user layer on disk, and the view of the catalog the editor works from."""

from __future__ import annotations

import json

from conftest import FakeSource, equipment_view

from custom_components.catalog_editor import const, context
from custom_components.catalog_editor.storage import UserCatalog, dump


def test_user_catalog_entries(tmp_path):
    catalog = UserCatalog(lambda *parts: str(tmp_path.joinpath(*parts)))
    root = tmp_path / "reeftech_catalog/user/equipment"
    assert catalog.root("equipment") == root
    assert not catalog.has("equipment", "item", "mine")
    assert catalog.read_visuals("equipment", "item", "mine") == {}

    catalog.write("equipment", "item", "mine", {"brand": "Me"}, {"image.webp": b"IMG"})
    assert json.loads((root / "items/mine/item.json").read_text()) == {"brand": "Me"}
    assert catalog.has("equipment", "item", "mine")
    assert catalog.read_visuals("equipment", "item", "mine") == {"image.webp": b"IMG"}

    # Replaced in one move, nothing left behind (dot folders are ignored by readers)
    catalog.write("equipment", "item", "mine", {"brand": "Me2"}, {"thumb.webp": b"T"})
    assert catalog.read_visuals("equipment", "item", "mine") == {"thumb.webp": b"T"}
    assert sorted(p.name for p in (root / "items").iterdir()) == ["mine"]

    catalog.write("equipment", "task", "clean", {"name": {"en": "Clean"}})
    assert catalog.has("equipment", "task", "clean")
    assert catalog.read_visuals("equipment", "task", "clean") == {}
    assert sorted(p.name for p in (root / "tasks").iterdir()) == ["clean.json"]

    assert catalog.delete("equipment", "item", "mine") is True
    assert catalog.delete("equipment", "task", "clean") is True
    assert catalog.delete("equipment", "item", "mine") is False
    assert dump({"é": 1}) == '{\n  "é": 1\n}\n'.encode()


def test_strip_entry_and_context(tmp_path):
    view = equipment_view(tmp_path / "pack")
    item = view["items"]["eheim-200"]
    assert context.strip_entry("item", item, view) == {
        "category": "heater",
        "brand": "Eheim",
        "model": "200",
    }
    explicit = {**item, "scopes": ["aquarium", "home"]}
    assert context.strip_entry("item", explicit, view)["scopes"] == ["aquarium", "home"]
    assert context.strip_entry("task", {"name": 1, "source": "x"}, view) == {"name": 1}

    ctx = context.build_context(view, "equipment")
    assert set(ctx.tasks) == {"clean"} and set(ctx.categories) == {"heater"}
    assert "source" not in ctx.categories["heater"]
    assert context.build_context(view, "equipment", ("task", "clean")).tasks == {}
    items = {"items": {"a": {"symbol": "A", "image": "x"}}}
    assert context.build_context(items, "parameters").parameters == {
        "a": {"symbol": "A"}
    }
    assert (
        context.build_context(items, "supplements", ("supplement", "a")).supplements
        == {}
    )


def test_water_test_context_and_label():
    view = {"items": {"a": {"brand": "B", "name": "K", "image": "x"}}}
    parameters = {"kh": {"unit": "dkh"}}
    ctx = context.build_context(view, "water_tests", ("water_test", "z"), parameters)
    assert ctx.water_tests == {"a": {"brand": "B", "name": "K"}}
    assert ctx.parameters == parameters
    assert (
        context.build_context(view, "water_tests", ("water_test", "a")).water_tests
        == {}
    )
    assert context.entry_label("water_test", "a", {"brand": "B", "name": "K"}) == "B K"
    assert context.entry_label("water_test", "a", {}) == "a"


def test_labels_and_lists(tmp_path):
    view = equipment_view(tmp_path / "pack")
    assert context.entry_label("supplement", "x", {"fullname": "B - KH"}) == "B - KH"
    assert context.entry_label("supplement", "x", {}) == "x"
    assert (
        context.entry_label("category", "heater", {"name": {"en": "Heater"}})
        == "Heater"
    )
    assert (
        context.entry_label("item", "e", {"brand": "Eheim", "model": "200"})
        == "Eheim 200"
    )
    assert context.entry_label("item", "e", {}) == "e"
    assert context.entry_label("task", "t", {"name": "bad"}) == "t"
    assert [e["id"] for e in context.list_entries(view, "item")] == ["eheim-200"]
    listed = context.list_entries(view, "item")[0]
    assert (listed["brand"], listed["category"]) == ("Eheim", "heater")
    assert context.list_entries(view, "item")[0]["label"] == "Eheim 200"
    assert context.list_entries({}, "item") == []
    assert listed["water_types"] is None
    fish = {
        const.VIEW_GROUPS["fish"]: {
            "guppy": {"name": {"en": "Guppy"}, "water_types": ["freshwater"]}
        }
    }
    assert context.list_entries(fish, "fish")[0]["water_types"] == ["freshwater"]


def test_locate_visual(tmp_path):
    pack = tmp_path / "pack"
    view = equipment_view(pack)
    updater = FakeSource("fake", "equipment", pack, view)
    item = view["items"]["eheim-200"]
    assert (
        context.locate_visual(updater, item, "image")
        == (pack / "items/eheim-200/image.png").resolve()
    )
    thumb = context.locate_visual(updater, item, "thumb")
    assert thumb is not None and thumb.name == "thumb.webp"
    assert context.locate_visual(updater, {"image": None}, "image") is None
    for url in (
        "/other/pack/x.png",  # not a served layer
        "/fake_catalog/pack/items/nope/image.png",  # no such file
        "/fake_catalog/pack/../../etc/passwd",  # leaves the layer
    ):
        assert context.locate_visual(updater, {"image": url}, "image") is None


def test_read_atlas_needs_a_complete_descriptor_and_a_local_atlas_file(tmp_path):
    """A descriptor without a usable atlas gives no animation (nothing is guessed)."""
    from custom_components.catalog_editor.catalog_pack import Layer

    layer = Layer("user", tmp_path, "/local", "s1")

    class Source:
        def layers(self):
            return [layer]

    source = Source()
    base = {"atlas": {"1x": "atlas.webp"}, "frame": [8, 8], "columns": 2, "clips": {}}

    def put(data, *, sheet=True):
        folder = tmp_path / "items" / "e"
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "item.json").write_text(json.dumps(data), encoding="utf-8")
        (folder / "atlas.webp").unlink(missing_ok=True)
        if sheet:
            (folder / "atlas.webp").write_bytes(b"IMG")

    assert context.read_atlas(source, "item", "missing") is None
    put(base)
    found = context.read_atlas(source, "item", "e")
    assert found is not None
    info, url = found
    assert info["columns"] == 2 and url == "/local/items/e/atlas.webp?v=s1"
    # each way the descriptor can be unusable
    put(base, sheet=False)  # the sheet is not there
    assert context.read_atlas(source, "item", "e") is None
    put({**base, "atlas": {"1x": "../atlas.webp"}})  # not a file of the entry
    assert context.read_atlas(source, "item", "e") is None
    put({k: v for k, v in base.items() if k != "clips"})  # no clips to play
    assert context.read_atlas(source, "item", "e") is None


def test_task_tree():
    """A task hangs under the deepest branch its categories share."""
    view = {
        "tasks": {
            "alone": {},  # one category asks for it
            "shared_scope": {},  # several categories of one scope
            "crosses": {},  # several scopes
            "orphan": {},  # no category at all
            "scopeless": {},  # a category without scopes
        },
        "categories": {
            "pump": {
                "scopes": ["pool"],
                "maintenance": [{"task": "alone"}, {"task": "shared_scope"}],
            },
            "filter": {
                "scopes": ["pool"],
                "maintenance": [{"task": "shared_scope"}, {"task": "crosses"}],
            },
            "boiler": {"scopes": ["home"], "maintenance": [{"task": "crosses"}]},
            "mystery": {"maintenance": [{"task": "scopeless"}]},
        },
        # a model of a brand hangs under the category it is a model of
        "items": {"acme-1": {"category": "pump", "maintenance": [{"task": "alone"}]}},
    }
    assert context.task_tree(view) == {
        "alone": ["pool", "pump"],
        "shared_scope": ["pool"],
        "crosses": [],
        "orphan": [],
        "scopeless": [],
    }
    # the tree reaches the entries, and only the tasks are given one
    (task,) = [e for e in context.list_entries(view, "task") if e["id"] == "alone"]
    assert task["path"] == ["pool", "pump"]
    assert context.list_entries(view, "category")[0]["path"] is None
    assert context.list_entries(view, "category")[0]["scopes"] == ["home"]
