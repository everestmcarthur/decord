// Module ID: 5184
// Function ID: 5185
// Name: BridgedStore
// Dependencies: [5185, 2]
// Exports: ensureValidMode

// Module 5184 (BridgedStore)
import FluxApi from "FluxApi" /* 5185 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/libdiscore/stores/BridgedStore.tsx");

export function ensureValidMode(typescript) {
  let str = "typescript";
  if ("typescript" === typescript) {
    str = typescript;
  } else {
    FluxApi;
  }
  return str;
}
