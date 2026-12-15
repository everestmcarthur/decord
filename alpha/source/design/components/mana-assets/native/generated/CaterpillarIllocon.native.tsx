// Module ID: 19492
// Function ID: 19493
// Name: CaterpillarIllocon
// Dependencies: [19, 21, 19493, 19494, 19495, 7021, 6022, 2]
// Exports: CaterpillarIllocon

// Module 19492 (CaterpillarIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef19493 from "module_19493" /* 19493 */;
import _modDef19494 from "module_19494" /* 19494 */;
import _modDef19495 from "module_19495" /* 19495 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19493 };
obj[1] = obj2;
obj[2] = { uri: _modDef19494 };
({ uri: _modDef19494 });
obj[3] = { uri: _modDef19495 };
({ uri: _modDef19495 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/CaterpillarIllocon.native.tsx");

export function CaterpillarIllocon(size) {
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
