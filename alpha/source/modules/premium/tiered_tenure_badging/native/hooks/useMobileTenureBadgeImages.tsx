// Module ID: 14629
// Function ID: 14630
// Name: useMobileTenureBadgeImages
// Dependencies: [1394, 14630, 14631, 14632, 14633, 14634, 14635, 14636, 14637, 14638, 14639, 14640, 14641, 14642, 14643, 14644, 14645, 14646, 14647, 14648, 14649, 14650, 14651, 14652, 14653, 2]
// Exports: getMobileTenureBadgeImages, useMobileTenureBadgeImages

// Module 14629 (useMobileTenureBadgeImages)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import AssetRegistryDefault from "AssetRegistry" /* 14630 */;
import _modDef14631 from "module_14631" /* 14631 */;
import _modDef14632 from "module_14632" /* 14632 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 14633 */;
import _modDef14634 from "module_14634" /* 14634 */;
import _modDef14635 from "module_14635" /* 14635 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 14636 */;
import _modDef14637 from "module_14637" /* 14637 */;
import _modDef14638 from "module_14638" /* 14638 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 14639 */;
import _modDef14640 from "module_14640" /* 14640 */;
import _modDef14641 from "module_14641" /* 14641 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 14642 */;
import _modDef14643 from "module_14643" /* 14643 */;
import _modDef14644 from "module_14644" /* 14644 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 14645 */;
import _modDef14646 from "module_14646" /* 14646 */;
import _modDef14647 from "module_14647" /* 14647 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 14648 */;
import _modDef14649 from "module_14649" /* 14649 */;
import _modDef14650 from "module_14650" /* 14650 */;
import AssetRegistryDefault8 from "AssetRegistry" /* 14651 */;
import _modDef14652 from "module_14652" /* 14652 */;
import _modDef14653 from "module_14653" /* 14653 */;
import size from "module_2" /* 2 */;

const TieredTenureBadge = PremiumConstants.TieredTenureBadge;
const obj = {};
obj[TieredTenureBadge.PREMIUM_TENURE_1_MONTH] = { small: AssetRegistryDefault, medium: _modDef14631, large: _modDef14632 };
({ small: AssetRegistryDefault, medium: _modDef14631, large: _modDef14632 });
obj[TieredTenureBadge.PREMIUM_TENURE_3_MONTH] = { small: AssetRegistryDefault2, medium: _modDef14634, large: _modDef14635 };
({ small: AssetRegistryDefault2, medium: _modDef14634, large: _modDef14635 });
obj[TieredTenureBadge.PREMIUM_TENURE_6_MONTH] = { small: AssetRegistryDefault3, medium: _modDef14637, large: _modDef14638 };
({ small: AssetRegistryDefault3, medium: _modDef14637, large: _modDef14638 });
obj[TieredTenureBadge.PREMIUM_TENURE_12_MONTH] = { small: AssetRegistryDefault4, medium: _modDef14640, large: _modDef14641 };
({ small: AssetRegistryDefault4, medium: _modDef14640, large: _modDef14641 });
obj[TieredTenureBadge.PREMIUM_TENURE_24_MONTH] = { small: AssetRegistryDefault5, medium: _modDef14643, large: _modDef14644 };
({ small: AssetRegistryDefault5, medium: _modDef14643, large: _modDef14644 });
obj[TieredTenureBadge.PREMIUM_TENURE_36_MONTH] = { small: AssetRegistryDefault6, medium: _modDef14646, large: _modDef14647 };
({ small: AssetRegistryDefault6, medium: _modDef14646, large: _modDef14647 });
obj[TieredTenureBadge.PREMIUM_TENURE_60_MONTH] = { small: AssetRegistryDefault7, medium: _modDef14649, large: _modDef14650 };
({ small: AssetRegistryDefault7, medium: _modDef14649, large: _modDef14650 });
obj[TieredTenureBadge.PREMIUM_TENURE_72_MONTH] = { small: AssetRegistryDefault8, medium: _modDef14652, large: _modDef14653 };
({ small: AssetRegistryDefault8, medium: _modDef14652, large: _modDef14653 });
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
