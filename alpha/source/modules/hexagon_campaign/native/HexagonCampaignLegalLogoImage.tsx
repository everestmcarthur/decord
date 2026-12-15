// Module ID: 17536
// Function ID: 17537
// Name: HexagonCampaignLegalLogoImage
// Dependencies: [19, 21, 17537, 17538, 6022, 7021, 2]
// Exports: HexagonCampaignLegalLogoImage

// Module 17536 (HexagonCampaignLegalLogoImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef17537 from "module_17537" /* 17537 */;
import _modDef17538 from "module_17538" /* 17538 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17537 };
obj[1] = obj2;
obj[2] = { uri: _modDef17537 };
({ uri: _modDef17537 });
obj[3] = { uri: _modDef17538 };
let closure_5 = { width: 32, height: 32 };
({ uri: _modDef17538 });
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
