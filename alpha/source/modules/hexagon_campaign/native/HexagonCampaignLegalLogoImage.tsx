// Module ID: 17437
// Function ID: 17438
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17438, 17439, 5957, 6956, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17437 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _modDef17438 from "module_17438" /* 17438 */;
import _modDef17439 from "module_17439" /* 17439 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17438 };
obj[1] = obj2;
obj[2] = { uri: _modDef17438 };
({ uri: _modDef17438 });
obj[3] = { uri: _modDef17439 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17439 });
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/HexagonCampaignLegalLogoImage.tsx");

export function HexagonCampaignLegalLogoImage(arg0) {
  let accessible;
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ accessible, resizeMode, style } = arg0);
  obj = { accessible, fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp accessible={accessible} fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
