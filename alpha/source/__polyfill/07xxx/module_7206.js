// Module ID: 7206
// Function ID: 7207
// Dependencies: [7204, 7150]
// Exports: useSimultaneousGestures

// Module 7206
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7204 from "module_7204" /* 7204 */;


export function useSimultaneousGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7204.useComposedGesture;
  _mod7204;
  const items1 = [ComposedGestureName.ComposedGestureName.Simultaneous, ...items];
  return useComposedGesture.apply(items1);
}
