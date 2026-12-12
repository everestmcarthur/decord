// Module ID: 14037
// Function ID: 14038
// Name: useMobileTenureBadgeImages
// Dependencies: [1391, 14038, 14039, 14040, 14041, 14042, 14043, 14044, 14045, 14046, 14047, 14048, 14049, 14050, 14051, 14052, 14053, 14054, 14055, 14056, 14057, 14058, 14059, 14060, 14061, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14037 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AssetRegistryDefault from "AssetRegistry" /* 14038 */;
import _modDef14039 from "module_14039" /* 14039 */;
import _modDef14040 from "module_14040" /* 14040 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14041 */;
import _modDef14042 from "module_14042" /* 14042 */;
import _modDef14043 from "module_14043" /* 14043 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14044 */;
import _modDef14045 from "module_14045" /* 14045 */;
import _modDef14046 from "module_14046" /* 14046 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14047 */;
import _modDef14048 from "module_14048" /* 14048 */;
import _modDef14049 from "module_14049" /* 14049 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14050 */;
import _modDef14051 from "module_14051" /* 14051 */;
import _modDef14052 from "module_14052" /* 14052 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14053 */;
import _modDef14054 from "module_14054" /* 14054 */;
import _modDef14055 from "module_14055" /* 14055 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14056 */;
import _modDef14057 from "module_14057" /* 14057 */;
import _modDef14058 from "module_14058" /* 14058 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14059 */;
import _modDef14060 from "module_14060" /* 14060 */;
import _modDef14061 from "module_14061" /* 14061 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14039, large: _modDef14040 };
({ small: AssetRegistryDefault, medium: _modDef14039, large: _modDef14040 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14042, large: _modDef14043 };
({ small: AssetRegistryDefault2, medium: _modDef14042, large: _modDef14043 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14045, large: _modDef14046 };
({ small: AssetRegistryDefault3, medium: _modDef14045, large: _modDef14046 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14048, large: _modDef14049 };
({ small: AssetRegistryDefault4, medium: _modDef14048, large: _modDef14049 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14051, large: _modDef14052 };
({ small: AssetRegistryDefault5, medium: _modDef14051, large: _modDef14052 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14054, large: _modDef14055 };
({ small: AssetRegistryDefault6, medium: _modDef14054, large: _modDef14055 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14057, large: _modDef14058 };
({ small: AssetRegistryDefault7, medium: _modDef14057, large: _modDef14058 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14060, large: _modDef14061 };
({ small: AssetRegistryDefault8, medium: _modDef14060, large: _modDef14061 });
const result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/native/hooks/useMobileTenureBadgeImages.tsx");

export function useMobileTenureBadgeImages(id) {
  let tmp = null;
  if (null != id) {
    tmp = obj[id];
  }
  return tmp;
}
export function getMobileTenureBadgeImages(arg0) {
  return obj[arg0];
}
