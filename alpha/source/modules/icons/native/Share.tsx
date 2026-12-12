// Module ID: 10753
// Function ID: 10754
// Name: Share
// Dependencies: [1381, 10754, 10755, 2]

// Module 10753 (Share)
import AssetRegistryDefault from "AssetRegistry" /* 10754 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10755 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (PlatformUtils.isIOS()) {
  importDefaultResult = AssetRegistryDefault;
} else {
  importDefaultResult = AssetRegistryDefault2;
}
const result = size.fileFinishedImporting("modules/icons/native/Share.tsx");

export default importDefaultResult;
