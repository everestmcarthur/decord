// Module ID: 19508
// Function ID: 19509
// Name: BeeIllocon
// Dependencies: [19, 21, 19509, 19510, 19511, 7021, 6022, 2]
// Exports: BeeIllocon

// Module 19508 (BeeIllocon)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef19509 from "module_19509" /* 19509 */;
import _modDef19510 from "module_19510" /* 19510 */;
import _modDef19511 from "module_19511" /* 19511 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef19509 };
obj[1] = obj2;
obj[2] = { uri: _modDef19510 };
({ uri: _modDef19510 });
obj[3] = { uri: _modDef19511 };
({ uri: _modDef19511 });
let size = size_mod;
const result = size.fileFinishedImporting("design/components/mana-assets/native/generated/BeeIllocon.native.tsx");

export function BeeIllocon(size) {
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
