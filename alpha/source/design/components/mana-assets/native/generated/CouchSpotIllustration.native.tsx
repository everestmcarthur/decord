// Module ID: 14867
// Function ID: 14868
// Name: CouchSpotIllustration
// Dependencies: [19, 21, 14868, 14869, 14870, 7123, 6122, 2]

// Module 14867 (CouchSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef14868 from "module_14868" /* 14868 */;
import _modDef14869 from "module_14869" /* 14869 */;
import _modDef14870 from "module_14870" /* 14870 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class CouchSpotIllustration {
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
let obj2 = { uri: _modDef14868 };
obj[1] = obj2;
let obj3 = { uri: _modDef14869 };
obj[2] = obj3;
obj[3] = { uri: _modDef14870 };
CouchSpotIllustration.asset = { kind: "illustration", width: 288, height: 162 };
({ uri: _modDef14870 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CouchSpotIllustration.native.tsx");

export { CouchSpotIllustration };
