// Module ID: 20313
// Function ID: 20314
// Name: react-native
// Dependencies: [1380, 2]
// Exports: getAppMajorVersion

// Module 20313 (react-native)
import react_native from "react-native" /* 1380 */;
import size from "module_2" /* 2 */;

const constants = react_native.getConstants();
const result = size.fileFinishedImporting("utils/native/AppInfoUtils.tsx");

export function getAppMajorVersion() {
  if (undefined === closure_0) {
    return -1;
  } else {
    const str = tmp.Version;
    const parts = str.split(".");
    let num = -1;
    if (2 === parts.length) {
      const _Number = Number;
      num = Number(parts[0]);
    }
    return num;
  }
}
