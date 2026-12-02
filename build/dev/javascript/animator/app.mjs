//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, paused, stroke_color, dark_canvas, current_drawing, drawings) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.stroke_color = stroke_color;
    this.dark_canvas = dark_canvas;
    this.current_drawing = current_drawing;
    this.drawings = drawings;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, paused, stroke_color, dark_canvas, current_drawing, drawings) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  paused,
  stroke_color,
  dark_canvas,
  current_drawing,
  drawings);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$5 = (value) => value.paused;
export const Model$Model$stroke_color = (value) => value.stroke_color;
export const Model$Model$6 = (value) => value.stroke_color;
export const Model$Model$dark_canvas = (value) => value.dark_canvas;
export const Model$Model$7 = (value) => value.dark_canvas;
export const Model$Model$current_drawing = (value) => value.current_drawing;
export const Model$Model$8 = (value) => value.current_drawing;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$9 = (value) => value.drawings;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SetStrokeColor extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStrokeColor = ($0) => new SetStrokeColor($0);
export const Msg$isSetStrokeColor = (value) => value instanceof SetStrokeColor;
export const Msg$SetStrokeColor$0 = (value) => value[0];

export class TogglePlay extends $CustomType {}
export const Msg$TogglePlay$const = new TogglePlay();
export const Msg$TogglePlay = () => Msg$TogglePlay$const;
export const Msg$isTogglePlay = (value) => value instanceof TogglePlay;

export class ToggleDarkCanvas extends $CustomType {}
export const Msg$ToggleDarkCanvas$const = new ToggleDarkCanvas();
export const Msg$ToggleDarkCanvas = () => Msg$ToggleDarkCanvas$const;
export const Msg$isToggleDarkCanvas = (value) =>
  value instanceof ToggleDarkCanvas;

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_stroke_color = "#3b82f6";

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://rohing-berk.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let lib = $data.load_library();
  let _block;
  let _pipe = $list.key_find(lib.drawings, lib.current);
  _block = $result.unwrap(_pipe, default_code);
  let initial_source = _block;
  return [
    new Model(
      initial_source,
      true,
      "",
      10,
      1.0,
      false,
      default_stroke_color,
      false,
      lib.current,
      lib.drawings,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(initial_source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => { return dispatch(new SetCode(initial_source)); },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function parse_float(s) {
  let $ = $float.parse(s);
  if ($ instanceof Ok) {
    return $;
  } else {
    return $result.map($int.parse(s), $int.to_float);
  }
}

function update_drawing_source(drawings, name, source) {
  return $list.map(
    drawings,
    (entry) => {
      let $ = entry[0] === name;
      if ($) {
        return [name, source];
      } else {
        return entry;
      }
    },
  );
}

function switch_drawing(model, name, source, drawings) {
  let save_effect = $effect.from(
    (_) => { return $data.save_library(new $data.Library(name, drawings)); },
  );
  let mount_effect = $editor.mount(
    source,
    (var0) => { return new SetCode(var0); },
  );
  let $ = run_source(model.shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let render_paths = $list.map(
      paths,
      (_capture) => { return $render.render_path(_capture, model.stroke_color); },
    );
    return [
      new Model(
        source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed,
        model.paused,
        model.stroke_color,
        model.dark_canvas,
        name,
        drawings,
      ),
      $effect.batch(
        listPrepend(
          save_effect,
          listPrepend(
            mount_effect,
            listPrepend(
              $effect.from(
                (_) => {
                  $render.set_drawing(render_paths);
                  return $render.reset_clock();
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed,
        model.paused,
        model.stroke_color,
        model.dark_canvas,
        name,
        drawings,
      ),
      $effect.batch(
        listPrepend(
          save_effect,
          listPrepend(
            mount_effect,
            listPrepend(
              $effect.from(
                (_) => { return $render.set_drawing($List$Empty$const); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ];
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let updated_drawings = update_drawing_source(
      model.drawings,
      model.current_drawing,
      text,
    );
    let save_effect = $effect.from(
      (_) => {
        return $data.save_library(
          new $data.Library(model.current_drawing, updated_drawings),
        );
      },
    );
    let $ = run_source(model.shape_slider, text);
    if ($ instanceof Ok) {
      let paths = $[0];
      let render_paths = $list.map(
        paths,
        (_capture) => {
          return $render.render_path(_capture, model.stroke_color);
        },
      );
      return [
        new Model(
          text,
          model.code_open,
          "",
          model.shape_slider,
          model.speed,
          model.paused,
          model.stroke_color,
          model.dark_canvas,
          model.current_drawing,
          updated_drawings,
        ),
        $effect.batch(
          listPrepend(
            save_effect,
            listPrepend(
              $effect.from(
                (_) => {
                  $render.set_drawing(render_paths);
                  return $render.reset_clock();
                },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    } else {
      let msg$1 = $[0];
      return [
        new Model(
          text,
          model.code_open,
          msg$1,
          model.shape_slider,
          model.speed,
          model.paused,
          model.stroke_color,
          model.dark_canvas,
          model.current_drawing,
          updated_drawings,
        ),
        $effect.batch(
          listPrepend(
            save_effect,
            listPrepend(
              $effect.from(
                (_) => { return $render.set_drawing($List$Empty$const); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ];
    }
  } else if (msg instanceof SelectDrawing) {
    let selected = msg[0];
    if (selected === "") {
      let $ = $string.trim($data.prompt_drawing_name());
      if ($ === "") {
        return [model, $effect.none()];
      } else {
        let name = $;
        let _block;
        let $2 = $list.key_find(model.drawings, name);
        if ($2 instanceof Ok) {
          let existing = $2[0];
          _block = [existing, model.drawings];
        } else {
          _block = [
            new_drawing_code,
            $list.append(
              model.drawings,
              listPrepend([name, new_drawing_code], $List$Empty$const),
            ),
          ];
        }
        let $1 = _block;
        let next_source = $1[0];
        let next_drawings = $1[1];
        return switch_drawing(model, name, next_source, next_drawings);
      }
    } else {
      let name = selected;
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        let next_source = $[0];
        return switch_drawing(model, name, next_source, model.drawings);
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof SetShapeSlider) {
    let val_str = msg[0];
    let $ = $int.parse(val_str);
    if ($ instanceof Ok) {
      let val = $[0];
      let $1 = run_source(val, model.source);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        let render_paths = $list.map(
          paths,
          (_capture) => {
            return $render.render_path(_capture, model.stroke_color);
          },
        );
        return [
          new Model(
            model.source,
            model.code_open,
            "",
            val,
            model.speed,
            model.paused,
            model.stroke_color,
            model.dark_canvas,
            model.current_drawing,
            model.drawings,
          ),
          $effect.from((_) => { return $render.set_drawing(render_paths); }),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            model.source,
            model.code_open,
            msg$1,
            val,
            model.speed,
            model.paused,
            model.stroke_color,
            model.dark_canvas,
            model.current_drawing,
            model.drawings,
          ),
          $effect.none(),
        ];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let val_str = msg[0];
    let $ = parse_float(val_str);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          rate,
          model.paused,
          model.stroke_color,
          model.dark_canvas,
          model.current_drawing,
          model.drawings,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetStrokeColor) {
    let color = msg[0];
    let $ = run_source(model.shape_slider, model.source);
    if ($ instanceof Ok) {
      let paths = $[0];
      let render_paths = $list.map(
        paths,
        (_capture) => { return $render.render_path(_capture, color); },
      );
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          color,
          model.dark_canvas,
          model.current_drawing,
          model.drawings,
        ),
        $effect.from((_) => { return $render.set_drawing(render_paths); }),
      ];
    } else {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.paused,
          color,
          model.dark_canvas,
          model.current_drawing,
          model.drawings,
        ),
        $effect.none(),
      ];
    }
  } else if (msg instanceof TogglePlay) {
    let next_paused = !model.paused;
    let _block;
    if (next_paused) {
      _block = 0.0;
    } else {
      let $ = model.speed === 0.0;
      if ($) {
        _block = 1.0;
      } else {
        _block = model.speed;
      }
    }
    let target_rate = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        next_paused,
        model.stroke_color,
        model.dark_canvas,
        model.current_drawing,
        model.drawings,
      ),
      $effect.from((_) => { return $render.set_speed(target_rate); }),
    ];
  } else if (msg instanceof ToggleDarkCanvas) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.paused,
        model.stroke_color,
        !model.dark_canvas,
        model.current_drawing,
        model.drawings,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.paused,
        model.stroke_color,
        model.dark_canvas,
        model.current_drawing,
        model.drawings,
      ),
      $effect.none(),
    ];
  }
}

function view_error(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let err = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(err), $List$Empty$const),
    );
  }
}

function view_controls(model) {
  let drawing_options = $list.map(
    model.drawings,
    (entry) => {
      let name = entry[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend(
            $attr.selected(name === model.current_drawing),
            $List$Empty$const,
          ),
        ),
        name,
      );
    },
  );
  let new_option = $html.option(
    listPrepend($attr.value(""), $List$Empty$const),
    "+ New drawing...",
  );
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $attr.value(model.current_drawing),
            listPrepend(
              $event.on_input((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
        ),
        $list.append(
          drawing_options,
          listPrepend(new_option, $List$Empty$const),
        ),
      ),
      listPrepend(
        $html.label(
          $List$Empty$const,
          listPrepend(
            $html.text("Shape: " + $int.to_string(model.shape_slider)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShapeSlider(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text(("Speed: " + $float.to_string(model.speed)) + "x"),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.min("-2.0"),
                        listPrepend(
                          $attr.max("3.0"),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text("Color: "),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("color"),
                      listPrepend(
                        $attr.value(model.stroke_color),
                        listPrepend(
                          $event.on_input(
                            (var0) => { return new SetStrokeColor(var0); },
                          ),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $event.on_click(Msg$TogglePlay$const),
                  $List$Empty$const,
                ),
                listPrepend(
                  $html.text(
                    (() => {
                      let $ = model.paused;
                      if ($) {
                        return "Play";
                      } else {
                        return "Pause";
                      }
                    })(),
                  ),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.button(
                  listPrepend(
                    $event.on_click(Msg$ToggleDarkCanvas$const),
                    $List$Empty$const,
                  ),
                  listPrepend(
                    $html.text(
                      (() => {
                        let $ = model.dark_canvas;
                        if ($) {
                          return "Light Canvas";
                        } else {
                          return "Dark Canvas";
                        }
                      })(),
                    ),
                    $List$Empty$const,
                  ),
                ),
                listPrepend(
                  $html.button(
                    listPrepend(
                      $event.on_click(Msg$ResetClock$const),
                      $List$Empty$const,
                    ),
                    listPrepend($html.text("Reset"), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  let _block;
  let $ = model.dark_canvas;
  if ($) {
    _block = "#0f172a";
  } else {
    _block = "#ffffff";
  }
  let canvas_bg = _block;
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend(
              $attr.class$("canvas"),
              listPrepend(
                $attr.style("background", canvas_bg),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          view_controls(model),
          listPrepend(view_error(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      471,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 14497,
        end: 14546,
        pattern_start: 14508,
        pattern_end: 14513
      }
    )
  }
  return undefined;
}
