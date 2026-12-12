// Module ID: 10054
// Function ID: 10055
// Name: UID
// Dependencies: [5769, 6718, 2]
// Exports: UID, uid, useUID

// Module 10054 (UID)
import uniqueIdDefault from "uniqueId" /* 5769 */;
import reactDefault from "react" /* 6718 */;
import size from "module_2" /* 2 */;

const f99189 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99189);
}
export function UID(children) {
  return children.children(reactDefault(f99189));
}
