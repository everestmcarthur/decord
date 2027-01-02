// Module ID: 10954
// Function ID: 10955
// Name: Share
// Dependencies: [1383, 10955, 10956, 2]

// Module 10954 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10955 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10956 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
