// Module ID: 14130
// Function ID: 14131
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14131, 14132, 5957, 6956, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14130 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _modDef14131 from "module_14131" /* 14131 */;
import _modDef14132 from "module_14132" /* 14132 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14131 };
obj[1] = obj2;
obj[2] = { uri: _modDef14131 };
({ uri: _modDef14131 });
obj[3] = { uri: _modDef14132 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14132 });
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
