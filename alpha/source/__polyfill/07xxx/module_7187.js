// Module ID: 7187
// Function ID: 7188
// Dependencies: [7159, 7176, 7150]
// Exports: useManualGesture

// Module 7187
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7159 from "module_7159" /* 7159 */;
import _mod7176 from "module_7176" /* 7176 */;

let closure_2 = {};

export function useManualGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7159;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7176;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Manual, clonedAndRemappedConfig);
}
