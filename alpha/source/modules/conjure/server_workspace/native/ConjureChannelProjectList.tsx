// Module ID: 19086
// Function ID: 19087
// Name: ConjureChannelProjectList
// Dependencies: [19, 17, 1071, 5256, 5963, 21, 575, 5398, 11566, 11533, 13995, 19087, 19088, 1100, 5835, 11023, 19090, 1114, 4499, 9366, 11325, 19078, 6868, 15336, 7107, 2]
// Exports: default

// Module 19086 (ConjureChannelProjectList)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11023 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19087 */;
import conjureServerProjectSidebar from "conjureServerProjectSidebar" /* 19088 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19090 */;
import react from "react" /* 19 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5963 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;

let CHANNEL_MARGIN_VERTICAL;
let CHANNEL_PADDING_VERTICAL;
let items;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let rect1;
let size;
let size1;
let size2;
let tmp;
const router_utils = tmp(1100);
const View = react_native.View;
const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
({ CHANNEL_MARGIN_VERTICAL, CHANNEL_PADDING_VERTICAL } = RedesignChannelListConstants);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const more = "more";
const rect = { top: nativeDefault.space.PX_10, bottom: nativeDefault.space.PX_10, left: nativeDefault.space.PX_6, right: nativeDefault.space.PX_8 };
const PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let obj = { rowOuter: { flexDirection: "row", alignSelf: "stretch", alignItems: "center" }, unreadContainer: obj2, unreadIcon: size, spineSpacer: obj3, spineCurve: size1, spineContinuation: rect1, itemShell: obj4, itemShellSelected: obj5, mainPress: obj6, trailing: obj7, spinner: obj8, dismissButton: size2 };
obj2 = { width: nativeDefault.space.PX_8, alignItems: "flex-start", justifyContent: "flex-start", alignSelf: "stretch" };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, marginLeft: -nativeDefault.space.PX_4, marginTop: nativeDefault.space.PX_12 };
obj3 = { width: nativeDefault.space.PX_26 };
size1 = { position: "absolute", left: 23, top: 0, height: "50%", width: PX_12, borderLeftWidth: 2, borderBottomWidth: 2, borderBottomLeftRadius: nativeDefault.radii.sm, borderColor: nativeDefault.colors.BORDER_STRONG };
rect1 = { position: "absolute", left: 23, top: "50%", bottom: 0, marginTop: -nativeDefault.space.PX_8, width: 2, backgroundColor: nativeDefault.colors.BORDER_STRONG };
obj4 = { flex: 1, flexDirection: "row", alignItems: "center", marginVertical: CHANNEL_MARGIN_VERTICAL, marginStart: nativeDefault.space.PX_4, marginEnd: nativeDefault.space.PX_8, borderRadius: nativeDefault.modules.mobile.CHANNEL_ITEM_RADIUS, overflow: "hidden" };
obj5 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_SELECTED };
obj6 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_8, paddingEnd: nativeDefault.space.PX_4, paddingVertical: CHANNEL_PADDING_VERTICAL };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flexShrink: 0 };
obj8 = { transform: items };
items = [{ scale: 0.7 }];
size2 = { height: nativeDefault.space.PX_20, width: nativeDefault.space.PX_24, marginEnd: nativeDefault.space.PX_6, alignItems: "center", justifyContent: "center", flexShrink: 0 };
let closure_11 = createStyles(obj);
let closure_12 = react.memo(function ConjureChannelProjectRow(project) {
  let SELECTED;
  let XSmallIcon;
  let callback;
  let intl4;
  let items10;
  let items11;
  let items12;
  let items13;
  let items8;
  let obj17;
  let stringResult;
  let tmp18Result;
  let tmp20Result4;
  project = project.project;
  const guildId = project.guildId;
  const selected = project.selected;
  let onPress;
  let callback1;
  let memo;
  let callback2;
  let callback3;
  const isLast = project.isLast;
  let tmp = closure_11();
  const id = project.id;
  let obj = project(selected[8]);
  const conjureRailTabActivity = obj.useConjureRailTabActivity(id);
  const arr = guildId(selected[9])(id, guildId, { subscribePresence: true });
  const tmp2Result = project(selected[9]);
  let result = tmp2Result.formatConjureActiveUsersAriaLabel(arr);
  const ChannelModes = tmp2(tmp3[10]).ChannelModes;
  if (selected) {
    SELECTED = ChannelModes.SELECTED;
  } else {
    SELECTED = tmp5 ? ChannelModes.UNREAD_IMPORTANT : ChannelModes.DEFAULT;
  }
  const items = [guildId, id];
  onPress = id.useCallback(() => {
    const obj = conjureStandaloneScenes;
    const result = obj.pushServerProjectScreen(guildId, id, "project_list", { replace: true });
  }, items);
  const items1 = [guildId, id, selected];
  callback1 = id.useCallback(() => {
    const obj = conjureServerProjectSidebar;
    const result = obj.dismissConjureServerProject(id);
    const tmp4 = selected;
    if (tmp4) {
      const tmpResult = router_utils;
      tmpResult.transitionTo(Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT), { navigationReplace: true });
    }
  }, items1);
  const items2 = [guildId];
  memo = id.useMemo(() => {
    let obj = conjureStandaloneScenes;
    return obj.projectOpener(guildId, (id) => {
      const obj = project(selected[11]);
      return obj.pushServerProjectScreen(guildId, id, "remix", { replace: true });
    });
  }, items2);
  const items3 = [guildId, memo, project];
  callback2 = id.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: metroImportDefault(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo };
    showActionSheet(obj);
  }, items3);
  const items4 = [guildId, callback1, onPress, callback2, project];
  callback3 = id.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: metroImportDefault(ConjureProjectMoreSheetDefault, obj2) };
    obj2 = { project, guildId, openChat, onMakeCopy: callback2, onDismiss: callback1 };
    showActionSheet(obj);
  }, items4);
  const items5 = [callback3];
  const items6 = [project.name, , ];
  const callback4 = id.useCallback((nativeEvent) => {
    if (nativeEvent.nativeEvent.actionName === more) {
      callback3();
    }
  }, items5);
  if ("working" === conjureRailTabActivity) {
    const intl2 = tmp2(tmp3[17]).intl;
    stringResult = intl2.string(tmp6(tmp3[18])["Y8pS+n"]);
  } else {
    stringResult = null;
    if ("unread" === conjureRailTabActivity && !selected) {
      const intl = tmp2(tmp3[17]).intl;
      stringResult = intl.string(tmp6(tmp3[18])["N+3Pzk"]);
    }
  }
  items6[1] = stringResult;
  items6[2] = result;
  const found = items6.filter((item) => null != item);
  const joined = found.join(", ");
  const intl3 = tmp2(tmp3[17]).intl;
  let obj2 = { style: tmp.spineCurve, pointerEvents: "none" };
  const combined = "" + intl3.string(tmp6(tmp3[18]).bWzWw9) + ", " + project.name;
  const items7 = [callback2(onPress, obj2), , ];
  let tmp20Result = null;
  if (!isLast) {
    const obj3 = { style: tmp.spineContinuation, pointerEvents: "none" };
    tmp20Result = tmp20(tmp19, obj3);
  }
  items7[1] = tmp20Result;
  const obj5 = { style: tmp.unreadContainer, children: tmp20Result4 };
  tmp20Result4 = null;
  const obj4 = { style: tmp.rowOuter, children: items8 };
  if ("unread" === conjureRailTabActivity && !selected) {
    const obj6 = { style: tmp.unreadIcon };
    tmp20Result4 = tmp20(tmp19, obj6);
  }
  items8 = [callback2(onPress, obj5), , ];
  const obj7 = { style: tmp.spineSpacer };
  items8[1] = callback2(onPress, obj7);
  const items9 = [tmp.itemShell, ];
  const obj8 = { style: items9, children: items13 };
  const tmp23 = selected && tmp.itemShellSelected;
  items9[1] = tmp23;
  const obj9 = { style: tmp.mainPress, onPress, onLongPress: callback3, accessible: true, accessibilityRole: "button", accessibilityLabel: joined, accessibilityState: { selected }, accessibilityActions: items10, onAccessibilityAction: callback4, children: items11 };
  const obj10 = { name: more, label: intl4.string(project(selected[17]).t["UKOtz+"]) };
  const AnimatedPressableHighlight = tmp2(tmp3[19]).AnimatedPressableHighlight;
  intl4 = tmp2(tmp3[17]).intl;
  items10 = [obj10];
  items11 = [callback2(tmp6(selected[20]), { project, size: "header" }), , ];
  const obj11 = { name: project.name, mode: SELECTED };
  items11[1] = callback2(project(selected[10]).BaseChannelName, obj11);
  if (arr.length > 0) {
    let tmp20Result5 = null;
    const obj12 = { style: tmp.trailing, children: items12 };
    if (arr.length > 0) {
      const obj13 = { users: arr, guildId, size: "sm", maxAvatars: 3, accessible: false };
      tmp20Result5 = tmp20(tmp2(tmp3[21]).ConjureBouncingAvatarPile, obj13);
    }
    items12 = [tmp20Result5, ];
    let tmp20Result6 = null;
    if ("working" === conjureRailTabActivity) {
      const obj14 = { size: "small", style: tmp.spinner };
      tmp20Result6 = tmp20(tmp2(tmp3[22]).ActivityIndicator, obj14);
    }
    items12[1] = tmp20Result6;
    tmp18Result = tmp18(tmp19, obj12);
  } else {
    tmp18Result = null;
  }
  const obj15 = { children: items7 };
  items11[2] = tmp18Result;
  items13 = [callback3(AnimatedPressableHighlight, obj9), ];
  const obj16 = { style: tmp.dismissButton, hitSlop: rect, onPress: callback1, accessibilityRole: "button", accessibilityLabel: combined, children: callback2(XSmallIcon, obj17) };
  obj17 = { size: "xs", color: guildId(selected[6]).colors.INTERACTIVE_ICON_DEFAULT };
  const tmp6Result = guildId(selected[23]);
  XSmallIcon = tmp2(tmp3[24]).XSmallIcon;
  items13[1] = callback2(tmp6Result, obj16);
  items8[2] = callback3(onPress, obj8);
  items7[2] = callback3(onPress, obj4);
  return callback3(onPress, obj15);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/server_workspace/native/ConjureChannelProjectList.tsx");

export default function ConjureChannelProjectList(openProjectId) {
  let guildId;
  let projects;
  ({ guildId: require, projects } = openProjectId);
  openProjectId = openProjectId.openProjectId;
  let tmp = null;
  if (0 !== projects.length) {
    let obj = {
      children: projects.map((project, index) => {
          const obj = { project, guildId: require, isLast: index === projects.length - 1, selected: project.id === openProjectId };
          return metroImportDefault(closure_12, obj, project.id);
        })
    };
    tmp = closure_7(View, obj);
  }
  return tmp;
};
