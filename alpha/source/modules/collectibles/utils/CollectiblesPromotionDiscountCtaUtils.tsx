// Module ID: 14864
// Function ID: 14865
// Name: CollectiblesPromotionDiscountCtaUtils
// Dependencies: [8769, 8773, 8779, 8775, 1113, 2]
// Exports: useDiscountPromotionPurchaseCtaText

// Module 14864 (CollectiblesPromotionDiscountCtaUtils)
import useCollectiblesPromotionForProduct from "useCollectiblesPromotionForProduct" /* 8769 */;
import CollectiblesStorefrontPricingIntegrationExperiment from "CollectiblesStorefrontPricingIntegrationExperiment" /* 8773 */;
import CollectiblesPromotionDiscountUtils from "CollectiblesPromotionDiscountUtils" /* 8775 */;
import CollectiblesTargetedOfferPromotionUtils from "CollectiblesTargetedOfferPromotionUtils" /* 8779 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/utils/CollectiblesPromotionDiscountCtaUtils.tsx");

export function useDiscountPromotionPurchaseCtaText(product) {
  const obj = useCollectiblesPromotionForProduct;
  const collectiblesPromotionForProduct = obj.useCollectiblesPromotionForProduct(product);
  let discount;
  const obj2 = CollectiblesStorefrontPricingIntegrationExperiment;
  const collectiblesStorefrontPricingIntegrationEnabled = obj2.useCollectiblesStorefrontPricingIntegrationEnabled("collectibles_discount_promotion_purchase_cta");
  if (collectiblesPromotionForProduct != null) {
    const rewardConfig = collectiblesPromotionForProduct.rewardConfig;
    if (rewardConfig != null) {
      discount = rewardConfig.discount;
    }
  }
  let tmp6 = null;
  if (null != discount) {
    if (!collectiblesStorefrontPricingIntegrationEnabled) {
      let stringResult;
      const tmpResult = CollectiblesPromotionDiscountUtils;
      if (100 === tmpResult.getPromotionFiatPercentOff(collectiblesPromotionForProduct)) {
        const intl2 = tmp(1113).intl;
        stringResult = intl2.string(tmp(1113).t["302tKP"]);
      } else {
        const intl = tmp(1113).intl;
        stringResult = intl.string(tmp(1113).t["7EGhnE"]);
      }
      tmp6 = stringResult;
    } else {
      tmp6 = null;
      CollectiblesTargetedOfferPromotionUtils;
    }
  }
  return tmp6;
}
