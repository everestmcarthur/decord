// Module ID: 14127
// Function ID: 14128
// Name: PremiumFeaturesProfilesImage
// Dependencies: [19, 21, 14128, 14129, 5957, 6956, 2]
// Exports: PremiumFeaturesProfilesImage

// Module 14127 (PremiumFeaturesProfilesImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _modDef14128 from "module_14128" /* 14128 */;
import _modDef14129 from "module_14129" /* 14129 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14128 };
obj[1] = obj2;
obj[2] = { uri: _modDef14128 };
({ uri: _modDef14128 });
obj[3] = { uri: _modDef14129 };
let closure_5 = { width: 285, height: 177 };
({ uri: _modDef14129 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesProfilesImage.tsx");

export function PremiumFeaturesProfilesImage(arg0) {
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
