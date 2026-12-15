// Module ID: 16252
// Function ID: 16253
// Name: CoerceOptionsToObject
// Dependencies: [16253]
// Exports: CoerceOptionsToObject

// Module 16252 (CoerceOptionsToObject)
import ToString from "ToString" /* 16253 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
