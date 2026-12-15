// Module ID: 19480
// Function ID: 19481
// Name: FrogIllocon
// Dependencies: [19, 21, 19481, 19482, 19483, 7021, 6022, 2]
// Exports: FrogIllocon

// Module 19480 (FrogIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef19481 from "module_19481" /* 19481 */;
import _modDef19482 from "module_19482" /* 19482 */;
import _modDef19483 from "module_19483" /* 19483 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19481 };
obj[1] = obj2;
obj[2] = { uri: _modDef19482 };
({ uri: _modDef19482 });
obj[3] = { uri: _modDef19483 };
({ uri: _modDef19483 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/FrogIllocon.native.tsx");

export function FrogIllocon(size) {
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
