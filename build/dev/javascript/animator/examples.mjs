//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "rainbow_rosette",
    "fn draw(shape_slider: Int) -> List(Path) {\n  let petals = 12 + shape_slider / 4\n  rosette(0, petals)\n}\n\nfn rosette(i: Int, n: Int) -> List(Path) {\n  case i >= n {\n    True -> []\n    False -> {\n      let deg = i * 360 / n\n      let cx = cos(deg, 160)\n      let cy = sin(deg, 160)\n      let c = hsl(deg, 85, 55)\n      [\n        Path(Circle(Point(cx, cy), 140, c), i * 2, i * 2 + 12, 3),\n        Path(ColorLine(Point(0, 0), Point(cx, cy), c), i * 2, i * 2 + 6, 2),\n        ..rosette(i + 1, n)\n      ]\n    }\n  }\n}\n",
  ],
  listPrepend(
    [
      "neon_polygons",
      "fn draw(shape_slider: Int) -> List(Path) {\n  rings(0, 8, shape_slider * 3)\n}\n\nfn rings(i: Int, count: Int, twist: Int) -> List(Path) {\n  case i >= count {\n    True -> []\n    False -> {\n      let r = 60 + i * 45\n      let base = twist + i * 18\n      let c = hsl(i * 42 + twist, 90, 58)\n      let pts = [\n        Point(cos(base, r), sin(base, r)),\n        Point(cos(base + 72, r), sin(base + 72, r)),\n        Point(cos(base + 144, r), sin(base + 144, r)),\n        Point(cos(base + 216, r), sin(base + 216, r)),\n        Point(cos(base + 288, r), sin(base + 288, r)),\n      ]\n      [\n        Path(Polygon(pts, c), i * 3, i * 3 + 12, 3),\n        Path(Arc(Point(0, 0), r + 16, base, base + 180, c), i * 3, i * 3 + 10, 2),\n        ..rings(i + 1, count, twist)\n      ]\n    }\n  }\n}\n",
    ],
    $List$Empty$const,
  ),
);
