// Module ID: 20460
// Function ID: 20461
// Name: react-native
// Dependencies: [20461, 2]
// Exports: getClientVersionForChangelog

// Module 20460 (react-native)
import react_native from "react-native" /* 20461 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
