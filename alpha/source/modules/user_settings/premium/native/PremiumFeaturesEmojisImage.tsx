// Module ID: 14211
// Function ID: 14212
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14212, 14213, 6022, 7021, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14211 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef14212 from "module_14212" /* 14212 */;
import _modDef14213 from "module_14213" /* 14213 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14212 };
obj[1] = obj2;
obj[2] = { uri: _modDef14212 };
({ uri: _modDef14212 });
obj[3] = { uri: _modDef14213 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14213 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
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
