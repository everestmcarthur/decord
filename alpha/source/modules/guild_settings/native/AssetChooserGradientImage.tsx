// Module ID: 20993
// Function ID: 20994
// Name: AssetChooserGradientImage
// Dependencies: [19, 21, 20994, 20995, 6122, 7123, 2]
// Exports: AssetChooserGradientImage

// Module 20993 (AssetChooserGradientImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef20994 from "module_20994" /* 20994 */;
import _modDef20995 from "module_20995" /* 20995 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20994 };
obj[1] = obj2;
obj[2] = { uri: _modDef20994 };
({ uri: _modDef20994 });
obj[3] = { uri: _modDef20995 };
let closure_5 = { width: 343, height: 193 };
({ uri: _modDef20995 });
const result = size.fileFinishedImporting("modules/guild_settings/native/AssetChooserGradientImage.tsx");

export function AssetChooserGradientImage(arg0) {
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
