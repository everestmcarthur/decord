// Module ID: 13181
// Function ID: 13182
// Name: NoPermsState
// Dependencies: [19, 17, 21, 7021, 13182, 13183, 13184, 13185, 5307, 575, 5314, 6114, 13110, 12312, 6022, 5826, 1113, 2]
// Exports: default

// Module 13181 (NoPermsState)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import shared from "shared" /* 5314 */;
import FastImageDefault from "FastImage" /* 6022 */;
import useThemeDefault from "useTheme" /* 6114 */;
import AppLauncherNativeUtils from "AppLauncherNativeUtils" /* 13110 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import "module_13182";
import metadata_mod from "module_13183" /* 13183 */;
import react_native2_mod from "react-native" /* 7021 */;
import "module_13184";
import metadata_mod2 from "module_13185" /* 13185 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj4;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let metadata = metadata_mod2;
let react_native2 = react_native2_mod;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj[3] = { uri: metadata };
const assetSource = react_native2.getAssetSource(obj);
metadata = metadata_mod2;
react_native2 = react_native2_mod;
let obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj2[3] = { uri: metadata };
const assetSource2 = react_native2.getAssetSource(obj2);
let obj3 = { container: obj4, textContainer: { flexShrink: 1 }, image: { width: 64, height: 64 } };
obj4 = { paddingVertical: 16, paddingHorizontal: 24, gap: 12, backgroundColor: nativeDefault.colors.BACKGROUND_APP_LAUNCHER_CARD_DEFAULT, borderRadius: nativeDefault.radii.lg, alignItems: "center", justifyContent: "flex-start", display: "flex", flexDirection: "row" };
let closure_8 = createStyles.createStyles(obj3);
const result = size.fileFinishedImporting("modules/app_launcher/native/screens/home/NoPermsState.tsx");

export default function EmptyState() {
  let intl;
  let items;
  const tmp = closure_8();
  const obj = shared;
  const tmp5 = obj.isThemeLight(useThemeDefault()) ? closure_7 : closure_6;
  const tmp2Result = AppLauncherNativeUtils;
  const logAppLauncherEmptyStateView = tmp2Result.useLogAppLauncherEmptyStateView(tmp2(12312).AppLauncherEmptyStateType.HOME_NO_PERMISSIONS);
  const obj2 = { style: tmp.container, children: items };
  items = [, ];
  const obj3 = { style: tmp.image, resizeMode: "contain", source: tmp5 };
  items[0] = React3(FastImageDefault, obj3);
  const obj4 = { style: tmp.textContainer, variant: "body-sm/medium", color: "text-muted", children: intl.string(intl2.t.uDnXXj) };
  const Text = tmp2(5826).Text;
  intl = tmp2(1113).intl;
  items[1] = React3(Text, obj4);
  return hasOwnProperty(View, obj2);
};
