// Module ID: 20431
// Function ID: 20432
// Name: BundleAbstractUI
// Dependencies: [19, 21, 20432, 20433, 20434, 7123, 6122, 2]

// Module 20431 (BundleAbstractUI)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef20432 from "module_20432" /* 20432 */;
import _modDef20433 from "module_20433" /* 20433 */;
import _modDef20434 from "module_20434" /* 20434 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class BundleAbstractUI {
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
let obj2 = { uri: _modDef20432 };
obj[1] = obj2;
let obj3 = { uri: _modDef20433 };
obj[2] = obj3;
obj[3] = { uri: _modDef20434 };
BundleAbstractUI.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef20434 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BundleAbstractUI.native.tsx");

export { BundleAbstractUI };
