// Module ID: 13790
// Function ID: 13791
// Name: InviteBackgroundImage
// Dependencies: [19, 21, 13791, 5957, 13792, 2]
// Exports: InviteBackgroundImage

// Module 13790 (InviteBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5957 */;
import _modDef13791 from "module_13791" /* 13791 */;
import AssetRegistryDefault from "AssetRegistry" /* 13792 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let source = { uri: _modDef13791 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  let items;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: AssetRegistryDefault, style: items, resizeMode };
  FastImageDefault;
  items = [closure_4, style];
  return <tmp source={source} placeholder={AssetRegistryDefault} style={items} resizeMode={resizeMode} />;
}
