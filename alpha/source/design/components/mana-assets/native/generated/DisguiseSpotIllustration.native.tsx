// Module ID: 20735
// Function ID: 20736
// Name: DisguiseSpotIllustration
// Dependencies: [19, 21, 20736, 20737, 20738, 7123, 6122, 2]

// Module 20735 (DisguiseSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef20736 from "module_20736" /* 20736 */;
import _modDef20737 from "module_20737" /* 20737 */;
import _modDef20738 from "module_20738" /* 20738 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class DisguiseSpotIllustration {
  constructor(width) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let obj3;
    let resizeMode;
    width = width.width;
    const height = width.height;
    let num = width.scale;
    ({ accessible, accessibilityLabel, resizeMode } = width);
    if (num === undefined) {
      num = 1;
    }
    const items = [width, height, num];
    const memo = react.useMemo(() => {
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 162 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode: obj3.getAssetResizeMode(resizeMode) };
    height(num[6]);
    obj2 = width(num[5]);
    obj3 = width(num[5]);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={obj3.getAssetResizeMode(resizeMode)} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef20736 };
obj[1] = obj2;
let obj3 = { uri: _modDef20737 };
obj[2] = obj3;
obj[3] = { uri: _modDef20738 };
DisguiseSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20738 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/DisguiseSpotIllustration.native.tsx");

export { DisguiseSpotIllustration };
