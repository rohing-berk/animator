//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(current, drawings) {
    super();
    this.current = current;
    this.drawings = drawings;
  }
}
export const Library$Library = (current, drawings) =>
  new Library(current, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$current = (value) => value.current;
export const Library$Library$0 = (value) => value.current;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const storage_key = "animator_library";

function default_library() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return new Library("default", $List$Empty$const);
  } else {
    let first_name = $.head[0];
    return new Library(first_name, $examples.all);
  }
}

function drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success([name, source]); },
      );
    },
  );
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(drawing_decoder()),
        (drawings) => { return $decode.success(new Library(current, drawings)); },
      );
    },
  );
}

export function load_library() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = $json.parse(raw, library_decoder());
    if ($1 instanceof Ok) {
      let lib = $1[0];
      let $2 = $list.key_find(lib.drawings, lib.current);
      if ($2 instanceof Ok) {
        return lib;
      } else {
        return default_library();
      }
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

export function save_library(library) {
  let _block;
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (entry) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(entry[0])],
                  listPrepend(
                    ["source", $json.string(entry[1])],
                    $List$Empty$const,
                  ),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  _block = $json.to_string(_pipe);
  let encoded = _block;
  return storage_set(storage_key, encoded);
}
