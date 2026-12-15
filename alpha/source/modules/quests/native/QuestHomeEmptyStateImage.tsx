// Module ID: 17239
// Function ID: 17240
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17240, 17241, 6022, 7021, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17239 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _modDef17240 from "module_17240" /* 17240 */;
import _modDef17241 from "module_17241" /* 17241 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17240 };
obj[1] = obj2;
obj[2] = { uri: _modDef17240 };
({ uri: _modDef17240 });
obj[3] = { uri: _modDef17241 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17241 });
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyStateImage.tsx");

export function QuestHomeEmptyStateImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
