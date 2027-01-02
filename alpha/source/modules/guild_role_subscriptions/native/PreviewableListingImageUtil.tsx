// Module ID: 21380
// Function ID: 21381
// Name: PreviewableListingImageUtil
// Dependencies: [21381, 2]
// Exports: getSource

// Module 21380 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 21381 */;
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
