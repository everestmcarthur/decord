// Module ID: 7203
// Function ID: 7204
// Dependencies: [7204, 7150]
// Exports: useCompetingGestures

// Module 7203
import ComposedGestureName from "ComposedGestureName" /* 7150 */;
import _mod7204 from "module_7204" /* 7204 */;


export function useCompetingGestures() {
  const items = [...arguments];
  const useComposedGesture = _mod7204.useComposedGesture;
  _mod7204;
  const items1 = [ComposedGestureName.ComposedGestureName.Race, ...items];
  return useComposedGesture.apply(items1);
}
