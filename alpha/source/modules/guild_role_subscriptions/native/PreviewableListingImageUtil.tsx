// Module ID: 20900
// Function ID: 20901
// Name: PreviewableListingImageUtil
// Dependencies: [20901, 2]
// Exports: getSource

// Module 20900 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20901 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/PreviewableListingImageUtil.tsx");

export function getSource(imageLocal) {
  if (null != imageLocal.imageLocal) {
    imageLocal = imageLocal.imageLocal;
  } else {
    const obj = ListingImageUtilAll;
    imageLocal = obj.getSource(imageLocal);
  }
  return imageLocal;
}
