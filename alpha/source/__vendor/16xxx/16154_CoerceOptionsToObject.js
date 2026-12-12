// Module ID: 16154
// Function ID: 16155
// Name: CoerceOptionsToObject
// Dependencies: [16155]
// Exports: CoerceOptionsToObject

// Module 16154 (CoerceOptionsToObject)
import ToString from "ToString" /* 16155 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
