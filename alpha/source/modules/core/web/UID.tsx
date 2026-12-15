// Module ID: 10126
// Function ID: 10127
// Name: UID
// Dependencies: [5834, 6783, 2]
// Exports: UID, uid, useUID

// Module 10126 (UID)
import uniqueIdDefault from "uniqueId" /* 5834 */;
import reactDefault from "react" /* 6783 */;
import size from "module_2" /* 2 */;

const f99760 = () => uniqueIdDefault("uid_");
const result = size.fileFinishedImporting("modules/core/web/UID.tsx");

export function uid() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "uid_";
  }
  return uniqueIdDefault(str);
}
export function useUID() {
  return reactDefault(f99760);
}
export function UID(children) {
  return children.children(reactDefault(f99760));
}
