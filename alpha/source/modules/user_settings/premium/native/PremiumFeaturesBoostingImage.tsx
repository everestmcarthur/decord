// Module ID: 14722
// Function ID: 14723
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14723, 14724, 6122, 7123, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14722 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14723 from "module_14723" /* 14723 */;
import _modDef14724 from "module_14724" /* 14724 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14723 };
obj[1] = obj2;
obj[2] = { uri: _modDef14723 };
({ uri: _modDef14723 });
obj[3] = { uri: _modDef14724 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14724 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesBoostingImage.tsx");

export function PremiumFeaturesBoostingImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
