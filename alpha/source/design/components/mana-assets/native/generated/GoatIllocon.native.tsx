// Module ID: 19476
// Function ID: 19477
// Name: GoatIllocon
// Dependencies: [19, 21, 19477, 19478, 19479, 7021, 6022, 2]
// Exports: GoatIllocon

// Module 19476 (GoatIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef19477 from "module_19477" /* 19477 */;
import _modDef19478 from "module_19478" /* 19478 */;
import _modDef19479 from "module_19479" /* 19479 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19477 };
obj[1] = obj2;
obj[2] = { uri: _modDef19478 };
({ uri: _modDef19478 });
obj[3] = { uri: _modDef19479 };
({ uri: _modDef19479 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/GoatIllocon.native.tsx");

export function GoatIllocon(size) {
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
