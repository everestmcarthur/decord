// Module ID: 9346
// Function ID: 9347
// Name: KeySerialization
// Dependencies: [9347, 2]
// Exports: serializeKey

// Module 9346 (KeySerialization)
import _modDef9347 from "module_9347" /* 9347 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  const obj = _modDef9347;
  return obj.fromByteArray(uint8Array);
}
