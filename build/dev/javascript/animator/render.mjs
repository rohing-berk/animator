//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Circle, ColorLine, Line, Point, Polygon } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

function clamp_channel(x) {
  let $ = x < 0;
  if ($) {
    return 0;
  } else {
    let $1 = x > 255;
    if ($1) {
      return 255;
    } else {
      return x;
    }
  }
}

function color_to_css(c) {
  let r = clamp_channel(c.r);
  let g = clamp_channel(c.g);
  let b = clamp_channel(c.b);
  return ((((("rgb(" + $int.to_string(r)) + ", ") + $int.to_string(g)) + ", ") + $int.to_string(
    b,
  )) + ")";
}

function sin_rad(rad) {
  let two_pi = 6.283185307179586;
  let pi = 3.141592653589793;
  let half_pi = 1.5707963267948966;
  let turns = $int.to_float($float.truncate(divideFloat(rad, two_pi)));
  let r0 = rad - (turns * two_pi);
  let _block;
  let $ = r0 < 0.0;
  if ($) {
    _block = r0 + two_pi;
  } else {
    _block = r0;
  }
  let r = _block;
  let _block$1;
  let $2 = r <= half_pi;
  if ($2) {
    _block$1 = [r, 1.0];
  } else {
    let $3 = r <= pi;
    if ($3) {
      _block$1 = [pi - r, 1.0];
    } else {
      let $4 = r <= (pi + half_pi);
      if ($4) {
        _block$1 = [r - pi, -1.0];
      } else {
        _block$1 = [two_pi - r, -1.0];
      }
    }
  }
  let $1 = _block$1;
  let x = $1[0];
  let sign = $1[1];
  let x2 = x * x;
  return (sign * x) * (1.0 - ((x2 / 6.0) * (1.0 - ((x2 / 20.0) * (1.0 - ((x2 / 42.0) * (1.0 - (x2 / 72.0))))))));
}

function cos_rad(rad) {
  return sin_rad(rad + 1.5707963267948966);
}

function arc_points_loop(
  loop$i,
  loop$segments,
  loop$center,
  loop$radius,
  loop$start_deg,
  loop$step,
  loop$acc
) {
  while (true) {
    let i = loop$i;
    let segments = loop$segments;
    let center = loop$center;
    let radius = loop$radius;
    let start_deg = loop$start_deg;
    let step = loop$step;
    let acc = loop$acc;
    let $ = i > segments;
    if ($) {
      return $list.reverse(acc);
    } else {
      let deg = start_deg + ($int.to_float(i) * step);
      let rad = ((deg * 3.141592653589793)) / 180.0;
      let pt = new Point(
        center.x + (radius * cos_rad(rad)),
        center.y + (radius * sin_rad(rad)),
      );
      loop$i = i + 1;
      loop$segments = segments;
      loop$center = center;
      loop$radius = radius;
      loop$start_deg = start_deg;
      loop$step = step;
      loop$acc = listPrepend(pt, acc);
    }
  }
}

function arc_points(center, radius, start_deg, end_deg, segments) {
  let step = divideFloat((end_deg - start_deg), $int.to_float(segments));
  return arc_points_loop(
    0,
    segments,
    center,
    radius,
    start_deg,
    step,
    $List$Empty$const,
  );
}

export function render_path(path, default_color) {
  let $ = path.shape;
  if ($ instanceof Line) {
    let a = $.start;
    let b = $.end;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path.thickness,
      default_color,
      path.start,
      path.end,
    );
  } else if ($ instanceof ColorLine) {
    let a = $.start;
    let b = $.end;
    let c = $.color;
    return new RenderPath(
      listPrepend(a, listPrepend(b, $List$Empty$const)),
      path.thickness,
      color_to_css(c),
      path.start,
      path.end,
    );
  } else if ($ instanceof Circle) {
    let center = $.center;
    let radius = $.radius;
    let c = $.color;
    return new RenderPath(
      arc_points(center, $float.absolute_value(radius), 0.0, 360.0, 64),
      path.thickness,
      color_to_css(c),
      path.start,
      path.end,
    );
  } else if ($ instanceof Arc) {
    let center = $.center;
    let radius = $.radius;
    let start_deg = $.start_deg;
    let end_deg = $.end_deg;
    let c = $.color;
    return new RenderPath(
      arc_points(center, $float.absolute_value(radius), start_deg, end_deg, 48),
      path.thickness,
      color_to_css(c),
      path.start,
      path.end,
    );
  } else {
    let points = $.points;
    let c = $.color;
    let _block;
    if (points instanceof $Empty) {
      _block = points;
    } else {
      let first = points.head;
      _block = $list.append(points, listPrepend(first, $List$Empty$const));
    }
    let closed = _block;
    return new RenderPath(
      closed,
      path.thickness,
      color_to_css(c),
      path.start,
      path.end,
    );
  }
}
