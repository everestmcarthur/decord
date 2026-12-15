// Module ID: 7453
// Function ID: 7454
// Dependencies: [7454]
// Exports: getDistanceForDirection

// Module 7453
import _mod7454 from "module_7454" /* 7454 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7454;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
