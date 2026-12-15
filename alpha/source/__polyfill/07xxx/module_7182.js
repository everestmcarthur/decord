// Module ID: 7182
// Function ID: 7183
// Dependencies: [7159, 7176, 7150]
// Exports: useFlingGesture

// Module 7182
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7159 from "module_7159" /* 7159 */;
import _mod7176 from "module_7176" /* 7176 */;

let closure_2 = {};

export function useFlingGesture(gestureHandlerProps) {
  let tmp = gestureHandlerProps;
  if (gestureHandlerProps === undefined) {
    tmp = closure_2;
  }
  const obj = _mod7159;
  const clonedAndRemappedConfig = obj.useClonedAndRemappedConfig(tmp);
  const obj2 = _mod7176;
  return obj2.useGesture(ComposedGestureName.SingleGestureName.Fling, clonedAndRemappedConfig);
}
