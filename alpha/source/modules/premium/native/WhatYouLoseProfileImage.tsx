// Module ID: 10542
// Function ID: 10543
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10543, 10544, 6122, 7123, 2]
// Exports: WhatYouLoseProfileImage

// Module 10542 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef10543 from "module_10543" /* 10543 */;
import _modDef10544 from "module_10544" /* 10544 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10543 };
obj[1] = obj2;
obj[2] = { uri: _modDef10543 };
({ uri: _modDef10543 });
obj[3] = { uri: _modDef10544 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10544 });
const result = size.fileFinishedImporting("modules/premium/native/WhatYouLoseProfileImage.tsx");

export function WhatYouLoseProfileImage(style) {
  let items;
  let obj2;
  style = style.style;
  const merged = Object.assign(style, Object.assign({ style: 0 }));
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items };
  FastImageDefault;
  const merged1 = Object.assign(merged);
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} />;
}
