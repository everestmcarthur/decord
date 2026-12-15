// Module ID: 14220
// Function ID: 14221
// Name: PremiumFeaturesBoostingImage
// Dependencies: [19, 21, 14221, 14222, 6022, 7021, 2]
// Exports: PremiumFeaturesBoostingImage

// Module 14220 (PremiumFeaturesBoostingImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef14221 from "module_14221" /* 14221 */;
import _modDef14222 from "module_14222" /* 14222 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14221 };
obj[1] = obj2;
obj[2] = { uri: _modDef14221 };
({ uri: _modDef14221 });
obj[3] = { uri: _modDef14222 };
let closure_5 = { width: 324, height: 187 };
({ uri: _modDef14222 });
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
