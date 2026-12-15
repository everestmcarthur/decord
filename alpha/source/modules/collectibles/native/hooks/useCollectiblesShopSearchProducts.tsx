// Module ID: 18208
// Function ID: 18209
// Name: useCollectiblesShopSearchProducts
// Dependencies: [19, 9649, 17254, 17253, 2]
// Exports: useCollectiblesShopSearchProducts

// Module 18208 (useCollectiblesShopSearchProducts)
import useCollectiblesShopProducts from "useCollectiblesShopProducts" /* 9649 */;
import useBadBundleFilter from "useBadBundleFilter" /* 17253 */;
import useAndroidUnsyncedFilter from "useAndroidUnsyncedFilter" /* 17254 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchProducts.tsx");

export function useCollectiblesShopSearchProducts(pageState) {
  let items;
  let closure_0 = pageState;
  const obj = useCollectiblesShopProducts;
  const collectiblesShopProducts = obj.useCollectiblesShopProducts(pageState, { needsCategory: false, flattenVariants: true });
  const obj2 = useAndroidUnsyncedFilter;
  const androidUnsyncedFilter = obj2.useAndroidUnsyncedFilter();
  const obj3 = useBadBundleFilter;
  const badBundleFilter = obj3.useBadBundleFilter();
  const obj4 = {
    products: react.useMemo(() => {
      const mapped = closure_0.map((item) => {
        let product;
        if (collectiblesShopProducts[item] != null) {
          product = tmp.product;
        }
        return product;
      });
      return badBundleFilter(androidUnsyncedFilter(mapped.filter((item) => null != item)));
    }, items),
    isLoadingProducts: pageState.some((item) => {
      let state;
      if (collectiblesShopProducts[item] != null) {
        state = tmp.state;
      }
      return "loading" === state;
    })
  };
  items = [pageState, collectiblesShopProducts, androidUnsyncedFilter, badBundleFilter];
  return obj4;
}
