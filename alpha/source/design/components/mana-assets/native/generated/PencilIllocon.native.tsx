// Module ID: 13824
// Function ID: 13825
// Name: PencilIllocon
// Dependencies: [19, 21, 13825, 13697, 13826, 7021, 6022, 2]
// Exports: PencilIllocon

// Module 13824 (PencilIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef13697 from "module_13697" /* 13697 */;
import _modDef13825 from "module_13825" /* 13825 */;
import _modDef13826 from "module_13826" /* 13826 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef13825 };
obj[1] = obj2;
obj[2] = { uri: _modDef13697 };
({ uri: _modDef13697 });
obj[3] = { uri: _modDef13826 };
({ uri: _modDef13826 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/PencilIllocon.native.tsx");

export function PencilIllocon(size) {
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
  obj2 = num(7021);
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={memo} accessible={accessible} accessibilityLabel={accessibilityLabel} resizeMode={resizeMode} />;
}
