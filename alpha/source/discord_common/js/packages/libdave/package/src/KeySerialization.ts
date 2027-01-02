// Module ID: 9545
// Function ID: 9546
// Name: KeySerialization
// Dependencies: [9546, 2]
// Exports: serializeKey

// Module 9545 (KeySerialization)
import _modDef9546 from "module_9546" /* 9546 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9546;
  return obj.fromByteArray(uint8Array);
}
