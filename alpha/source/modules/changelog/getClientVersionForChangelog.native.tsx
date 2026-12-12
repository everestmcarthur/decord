// Module ID: 20312
// Function ID: 20313
// Name: react-native
// Dependencies: [20313, 2]
// Exports: getClientVersionForChangelog

// Module 20312 (react-native)
import react_native from "react-native" /* 20313 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
