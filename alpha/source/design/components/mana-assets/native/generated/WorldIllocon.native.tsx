// Module ID: 14383
// Function ID: 14384
// Name: WorldIllocon
// Dependencies: [19, 21, 14384, 14385, 14386, 7123, 6122, 2]

// Module 14383 (WorldIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14384 from "module_14384" /* 14384 */;
import _modDef14385 from "module_14385" /* 14385 */;
import _modDef14386 from "module_14386" /* 14386 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

class WorldIllocon {
  constructor(size) {
    let accessibilityLabel;
    let accessible;
    let obj2;
    let resizeMode;
    let num = size.size;
    ({ accessible, accessibilityLabel, resizeMode } = size);
    if (num === undefined) {
      num = 64;
    }
    const items = [num];
    const memo = react.useMemo(() => {
      size = { width: num, height: num, intrinsicWidth: 64, intrinsicHeight: 64 };
      obj = react_native;
      return obj.getAssetSizeStyle(size);
    }, items);
    obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: memo, accessible, accessibilityLabel, resizeMode };
    FastImageDefault;
    obj2 = num(7123);
    return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
  }
}
const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14384 };
obj[1] = obj2;
obj[2] = { uri: _modDef14385 };
({ uri: _modDef14385 });
obj[3] = { uri: _modDef14386 };
WorldIllocon.asset = { kind: "illocon", width: 64, height: 64 };
({ uri: _modDef14386 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/WorldIllocon.native.tsx");

export { WorldIllocon };
