// Module ID: 17822
// Function ID: 17823
// Name: ChestLogoSpotIllustration
// Dependencies: [19, 21, 17823, 17824, 17825, 7123, 6122, 2]

// Module 17822 (ChestLogoSpotIllustration)
import Fragment from "Fragment" /* 21 */;
import react_native from "react-native" /* 7123 */;
import _modDef17823 from "module_17823" /* 17823 */;
import _modDef17824 from "module_17824" /* 17824 */;
import _modDef17825 from "module_17825" /* 17825 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class ChestLogoSpotIllustration {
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
      size = { width, height, scale: num, intrinsicWidth: 288, intrinsicHeight: 192 };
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
let obj2 = { uri: _modDef17823 };
obj[1] = obj2;
let obj3 = { uri: _modDef17824 };
obj[2] = obj3;
obj[3] = { uri: _modDef17825 };
ChestLogoSpotIllustration.asset = { kind: "illustration", width: 288, height: 192 };
({ uri: _modDef17825 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/ChestLogoSpotIllustration.native.tsx");

export { ChestLogoSpotIllustration };
