import jsonpointer from "jsonpointer";

export function getValueByPointer(state: object, pointer: string): unknown {
  return jsonpointer.get(state, pointer);
}
