// Module ID: 9418
// Function ID: 9419
// Name: KeySerialization
// Dependencies: [9419, 2]
// Exports: serializeKey

// Module 9418 (KeySerialization)
import _modDef9419 from "module_9419" /* 9419 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9419;
  return obj.fromByteArray(uint8Array);
}
