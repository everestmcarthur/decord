// Module ID: 20781
// Function ID: 20782
// Name: react-native
// Dependencies: [20782, 2]
// Exports: getClientVersionForChangelog

// Module 20781 (react-native)
import react_native from "react-native" /* 20782 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/changelog/getClientVersionForChangelog.native.tsx");

export function getClientVersionForChangelog() {
  const obj = react_native;
  return obj.getAppMajorVersion();
}
