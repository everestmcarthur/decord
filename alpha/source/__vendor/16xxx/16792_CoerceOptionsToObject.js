// Module ID: 16792
// Function ID: 16793
// Name: CoerceOptionsToObject
// Dependencies: [16793]
// Exports: CoerceOptionsToObject

// Module 16792 (CoerceOptionsToObject)
import ToString from "ToString" /* 16793 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
