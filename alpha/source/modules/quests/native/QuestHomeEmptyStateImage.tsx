// Module ID: 17140
// Function ID: 17141
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17141, 17142, 5957, 6956, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17140 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _modDef17141 from "module_17141" /* 17141 */;
import _modDef17142 from "module_17142" /* 17142 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17141 };
obj[1] = obj2;
obj[2] = { uri: _modDef17141 };
({ uri: _modDef17141 });
obj[3] = { uri: _modDef17142 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17142 });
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
