// Module ID: 7205
// Function ID: 7206
// Dependencies: [7204, 7150]
// Exports: useExclusiveGestures

// Module 7205
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7204 from "module_7204" /* 7204 */;


export function useExclusiveGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7204.useComposedGesture;
  _mod7204;
  const items1 = [ComposedGestureName.ComposedGestureName.Exclusive, ...items];
  const applyResult = useComposedGesture.apply(items1);
  applyResult.type = ComposedGestureName.ComposedGestureName.Exclusive;
  return applyResult;
}
