// Module ID: 19698
// Function ID: 19699
// Name: ConjureNativeBotPreview
// Dependencies: [32, 19, 17, 1392, 5552, 8065, 8006, 21, 5398, 575, 12936, 5926, 15336, 1114, 4499, 504, 6122, 7889, 6997, 12841, 9499, 5940, 9205, 6139, 1503, 7836, 19653, 1419, 11061, 9484, 9485, 2]
// Exports: default

// Module 19698 (ConjureNativeBotPreview)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import transitionToGuild from "transitionToGuild" /* 9205 */;
import SlashBoxIcon2 from "SlashBoxIcon" /* 12936 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15336 */;
import conjureBotPreview from "conjureBotPreview" /* 19653 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8065 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let StyleSheet;
let closure_14;
let closure_15;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj18;
let obj19;
let obj2;
let obj20;
let obj21;
let obj22;
let obj23;
let obj24;
let obj25;
let obj26;
let obj27;
let obj28;
let obj29;
let obj3;
let obj30;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let size3;
let size4;
function SlashCommandRow(command) {
  let Text;
  let Text2;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let obj10;
  let obj7;
  command = command.command;
  const onTry = command.onTry;
  let rowDivider = command.showDivider;
  const tmp = closure_16();
  const items = [tmp.commandRow, ];
  if (rowDivider) {
    rowDivider = tmp.rowDivider;
  }
  const obj = { style: items, children: null };
  items[1] = rowDivider;
  const obj2 = { style: tmp.boxTopRow, children: null };
  const obj3 = { style: tmp.commandName, children: items1 };
  const obj4 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
  const SlashBoxIcon = SlashBoxIcon2.SlashBoxIcon;
  items1 = [map1(SlashBoxIcon, obj4), ];
  const obj5 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 1, children: items2 };
  items2 = ["/", command.name];
  items1[1] = gesture(Text_Text.Text, obj5);
  const items3 = [gesture(metroImportAll, obj3), ];
  if (command.dmCapable) {
    let tmp4Result;
    if (null != onTry) {
      const obj6 = {
        style: tmp.tryPill,
        accessibilityRole: "button",
        accessibilityLabel: "" + intl2.string(_modDef4499.PoUMeq) + " /" + command.name,
        onPress() {
              return onTry(command.name);
            },
        children: map1(Text2, obj7)
      };
      const tmp7Result = AnimatedPressableOpacityDefault;
      intl2 = tmp5(1114).intl;
      const _HermesInternal = HermesInternal;
      obj7 = { variant: "body-xs/semibold", color: "text-strong", children: intl3.string(_modDef4499.PoUMeq) };
      Text2 = tmp5(5926).Text;
      intl3 = tmp5(1114).intl;
      tmp4Result = tmp4(tmp7Result, obj6);
    }
    items3[1] = tmp4Result;
    obj2.children = items3;
    const items4 = [gesture(metroImportAll, obj2), ];
    let tmp4Result2 = null;
    if (null != command.description) {
      const obj8 = { variant: "body-xs/normal", color: "text-muted", children: command.description };
      tmp4Result2 = tmp4(tmp5(5926).Text, obj8);
    }
    items4[1] = tmp4Result2;
    obj.children = items4;
    return gesture(metroImportAll, obj);
  }
  const obj9 = { style: tmp.tag, children: map1(Text, obj10) };
  obj10 = { variant: "body-xs/medium", color: "text-muted", children: intl.string(_modDef4499.htyNAq) };
  Text = tmp5(5926).Text;
  intl = tmp5(1114).intl;
  tmp4Result = tmp4(tmp3, obj9);
}
function NativeContextMenuTile(command) {
  let currentUser;
  let intl2;
  let intl3;
  let isPersonal;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let showDivider;
  let tmp12;
  let v2KeEUb;
  command = command.command;
  ({ isPersonal, onPreviewMenu: importDefault, showDivider } = command);
  const tmp = closure_16();
  const items = [UserStore];
  const obj = command(504);
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let globalName;
  const type = command.type;
  if (stateFromStores != null) {
    globalName = stateFromStores.globalName;
  }
  if (globalName == null) {
    let username;
    if (stateFromStores != null) {
      username = stateFromStores.username;
    }
    globalName = username;
  }
  if (globalName == null) {
    const intl = tmp2(1114).intl;
    globalName = intl.string(_modDef4499["Z5jX2/"]);
  }
  let avatarSource;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined, false, 48);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  const tmp10 = _modDef4499;
  if (2 === type) {
    let Lys5wi;
    let tmp13;
    if (isPersonal) {
      Lys5wi = tmp10.ioUoeg;
      tmp13 = tmp9;
    } else {
      Lys5wi = tmp10.Lys5wi;
      tmp13 = tmp9;
    }
    tmp12 = tmp13;
    v2KeEUb = Lys5wi;
  } else if (isPersonal) {
    v2KeEUb = tmp10["2KeEUb"];
    tmp12 = tmp9;
  } else {
    v2KeEUb = tmp10["/ht1xm"];
    tmp12 = tmp9;
  }
  const items1 = [tmp.contextRow, ];
  const tmp12Result = tmp12(15336);
  if (showDivider) {
    showDivider = tmp.rowDivider;
  }
  const obj2 = {
    style: items1,
    accessibilityRole: "button",
    accessibilityLabel: command.name,
    onPress() {
      return importDefault(command);
    },
    children: items5
  };
  items1[1] = showDivider;
  let tmp17 = null;
  const obj3 = { style: tmp.targetRow, children: items4 };
  const obj4 = { style: tmp.targetLeft, children: items2 };
  if (null != avatarSource) {
    const obj5 = { source: avatarSource, style: tmp.targetAvatar };
    tmp17 = closure_13(tmp12(6122), obj5);
  }
  items2 = [tmp17, ];
  const obj6 = { style: tmp.targetCopy, children: items3 };
  items3 = [closure_13(command(5926).Text, { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: globalName }), ];
  let tmp19Result = null;
  if (2 !== type) {
    const obj7 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: intl2.string(tmp12(4499)["69uivT"]) };
    const Text = tmp2(5926).Text;
    intl2 = tmp2(1114).intl;
    tmp19Result = tmp19(Text, obj7);
  }
  items3[1] = tmp19Result;
  items2[1] = closure_14(closure_8, obj6);
  items4 = [closure_14(closure_8, obj4), ];
  const obj8 = { size: "xs", color: tmp12(575).colors.ICON_MUTED };
  const ChevronSmallRightIcon = tmp2(7889).ChevronSmallRightIcon;
  items4[1] = closure_13(ChevronSmallRightIcon, obj8);
  items5 = [closure_14(closure_8, obj3), ];
  const obj10 = { style: tmp.commandName, children: items6 };
  const obj9 = { style: tmp.contextMeta, children: items7 };
  const obj11 = { size: "xs", color: tmp12(575).colors.ICON_SUBTLE };
  const AppsIcon = tmp2(6997).AppsIcon;
  items6 = [closure_13(AppsIcon, obj11), ];
  const obj12 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 1, children: command.name };
  items6[1] = closure_13(command(5926).Text, obj12);
  items7 = [closure_14(closure_8, obj10), ];
  const obj13 = { variant: "body-xs/normal", color: "text-muted", children: intl3.string(v2KeEUb) };
  const Text2 = tmp2(5926).Text;
  intl3 = tmp2(1114).intl;
  items7[1] = closure_13(Text2, obj13);
  items5[1] = closure_14(closure_8, obj9);
  return closure_14(tmp12Result, obj2);
}
function NativeBotProfileCard(guildId) {
  let avatarSource;
  let contextMenuCommands;
  let description;
  let displayName;
  let intl2;
  let intl4;
  let intl5;
  let intl6;
  let isGuildProject;
  let isLive;
  let isOutdated;
  let items;
  let items1;
  let items11;
  let items2;
  let items3;
  let items5;
  let items6;
  let items9;
  let model;
  let obj2;
  let onPreviewMenu;
  let onTry;
  let slashCommands;
  let standalone;
  let string;
  let tmp2Result;
  let tmp2Result4;
  let tmp6;
  let tmp6Result;
  ({ description, avatarSource, model } = guildId);
  guildId = guildId.guildId;
  ({ isLive, onTrySlashCommand: dependencyMap, onPreviewContextMenu: _slicedToArray } = guildId);
  ({ displayName, isGuildProject, isOutdated, standalone } = guildId);
  const tmp = closure_16();
  let obj = { contentContainerStyle: tmp.scrollContent, children: closure_14(closure_8, obj2) };
  obj2 = { style: tmp.card, children: items };
  items = [, , ];
  const obj3 = { style: tmp.banner };
  items[0] = closure_13(closure_8, obj3);
  const obj4 = { style: tmp.avatarWrap, children: tmp2Result };
  const tmp3 = closure_7;
  if (null != avatarSource) {
    const obj5 = { source: avatarSource, style: tmp.avatarImage };
    tmp2Result = tmp2(guildId(6122), obj5);
    tmp6 = guildId;
  } else {
    const obj6 = { style: tmp.avatarFallback, children: tmp2Result4 };
    if (model.hasBotSurface) {
      const obj7 = { size: "lg", color: guildId(575).colors.ICON_STRONG };
      const RobotIcon = tmp24(12841).RobotIcon;
      tmp2Result4 = tmp2(RobotIcon, obj7);
      tmp6 = guildId;
    } else {
      tmp6 = guildId;
      const obj8 = { size: "lg", color: guildId(575).colors.ICON_STRONG };
      const SlashBoxIcon = tmp24(12936).SlashBoxIcon;
      tmp2Result4 = tmp2(SlashBoxIcon, obj8);
    }
    tmp2Result = tmp2(tmp5, obj6);
  }
  items[1] = closure_13(closure_8, obj4);
  const obj10 = { style: tmp.identity, children: items2 };
  const obj11 = { style: tmp.nameRow, children: items1 };
  const obj9 = { style: tmp.cardBody, children: items3 };
  items1 = [closure_13(model(5926).Heading, { variant: "heading-lg/semibold", color: "text-strong", children: displayName }), closure_13(tmp6(9499), {})];
  items2 = [closure_14(closure_8, obj11), ];
  let tmp2Result5 = null;
  if (description.length > 0) {
    const obj12 = { variant: "body-sm/normal", color: "text-subtle", children: description };
    tmp2Result5 = tmp2(tmp13(5926).Text, obj12);
  }
  items2[1] = tmp2Result5;
  items3 = [closure_14(closure_8, obj10), , , , ];
  let tmp2Result6 = null;
  if (model.hasCapabilities) {
    const obj13 = { style: tmp.divider };
    tmp2Result6 = tmp2(tmp5, obj13);
  }
  items3[1] = tmp2Result6;
  let tmp4Result = null;
  if (model.slashCommands.length > 0) {
    const obj14 = { style: tmp.section, children: items5 };
    const Heading = tmp13(5926).Heading;
    const intl = tmp13(1114).intl;
    const items4 = [intl.string(tmp6(4499)["7R4IAH"]), ];
    let str = "";
    if (model.slashCommands.length > 4) {
      const _HermesInternal = HermesInternal;
      str = " (" + model.slashCommands.length + ")";
    }
    const obj15 = { variant: "heading-sm/semibold", color: "text-strong", children: items4 };
    items4[1] = str;
    items5 = [closure_14(Heading, obj15), ];
    const obj16 = {
      style: tmp.groupList,
      children: slashCommands.map((command, index) => {
          const obj = { command, onTry: dependencyMap, showDivider: index < model.slashCommands.length - 1 };
          return map1(SlashCommandRow, obj, command.name);
        })
    };
    slashCommands = model.slashCommands;
    items5[1] = closure_13(closure_8, obj16);
    tmp4Result = tmp4(tmp5, obj14);
  }
  items3[2] = tmp4Result;
  let tmp4Result4 = null;
  if (model.contextMenuCommands.length > 0) {
    const obj17 = { style: tmp.section, children: items6 };
    const obj18 = { variant: "heading-sm/semibold", color: "text-strong", children: intl2.string(tmp6(4499).jrfEiC) };
    const Heading2 = tmp13(5926).Heading;
    intl2 = tmp13(1114).intl;
    items6 = [closure_13(Heading2, obj18), ];
    const obj19 = {
      style: tmp.groupList,
      children: contextMenuCommands.map((command, index) => {
          const obj = { command, isPersonal: model.isPersonal, onPreviewMenu: _slicedToArray, showDivider: index < model.contextMenuCommands.length - 1 };
          return map1(NativeContextMenuTile, obj, "" + command.type + ":" + command.name);
        })
    };
    contextMenuCommands = model.contextMenuCommands;
    items6[1] = closure_13(closure_8, obj19);
    tmp4Result4 = tmp4(tmp5, obj17);
  }
  items3[3] = tmp4Result4;
  let tmp4Result6 = null;
  if (standalone) {
    const obj20 = { style: tmp.divider };
    const items7 = [closure_13(closure_8, obj20), ];
    const tmp20 = closure_15;
    if (isGuildProject) {
      let obj29;
      if (null != guildId) {
        let tmp22;
        const obj21 = { style: null, children: null };
        if (isLive) {
          obj21.style = tmp.footerStack;
          const obj22 = {
            size: "sm",
            variant: "secondary",
            text: intl5.string(tmp6(4499)["70xd5Z"]),
            onPress() {
                      const obj = transitionToGuild;
                      return obj.transitionToGuild(guildId);
                    }
          };
          const Button = tmp13(5940).Button;
          intl5 = tmp13(1114).intl;
          const items8 = [closure_13(Button, obj22), ];
          let tmp4Result5 = null;
          if (isOutdated) {
            const obj23 = { style: tmp.hintRow, children: items9 };
            const obj24 = { size: "xs", color: tmp6(575).colors.ICON_MUTED };
            const CircleInformationIcon3 = tmp13(6139).CircleInformationIcon;
            items9 = [closure_13(CircleInformationIcon3, obj24), ];
            const obj25 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hintCopy, children: intl6.string(tmp6(4499).AOc17X) };
            const Text3 = tmp13(5926).Text;
            intl6 = tmp13(1114).intl;
            items9[1] = closure_13(Text3, obj25);
            tmp4Result5 = tmp4(tmp5, obj23);
          }
          items8[1] = tmp4Result5;
          obj21.children = items8;
          tmp22 = obj21;
        } else {
          obj21.style = tmp.hintRow;
          const obj26 = { size: "xs", color: tmp6(575).colors.ICON_MUTED };
          const CircleInformationIcon2 = tmp13(6139).CircleInformationIcon;
          const items10 = [closure_13(CircleInformationIcon2, obj26), ];
          const obj27 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hintCopy, children: intl4.string(tmp6(4499)["3JmYas"]) };
          const Text2 = tmp13(5926).Text;
          intl4 = tmp13(1114).intl;
          items10[1] = closure_13(Text2, obj27);
          obj21.children = items10;
          tmp22 = obj21;
        }
        obj29 = tmp22;
      }
      const obj28 = { children: items7 };
      items7[1] = closure_14(closure_8, obj29);
      tmp4Result6 = tmp4(tmp20, obj28);
    }
    obj29 = { style: tmp.hintRow, children: items11 };
    const obj30 = { size: "xs", color: tmp6(575).colors.ICON_MUTED };
    const CircleInformationIcon = tmp13(6139).CircleInformationIcon;
    items11 = [closure_13(CircleInformationIcon, obj30), ];
    const obj31 = { variant: "body-xs/normal", color: "text-muted", style: tmp.hintCopy, children: string(isLive ? tmp6Result["30CvSM"] : tmp6Result["/wMpDc"]) };
    const Text = tmp13(5926).Text;
    const intl3 = tmp13(1114).intl;
    string = intl3.string;
    tmp6Result = tmp6(4499);
    items11[1] = closure_13(Text, obj31);
  }
  items3[4] = tmp4Result6;
  items[2] = closure_14(closure_8, obj9);
  return closure_13(tmp3, obj);
}
({ Modal: hasOwnProperty, Pressable: metroRequire, ScrollView: metroImportDefault, View: metroImportAll, StyleSheet } = react_native);
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, segmentedWrap: obj2, hiddenPane: { display: "none" }, dmPane: { flex: 1 }, scrollContent: obj3, card: obj4, banner: obj5, avatarWrap: size, avatarImage: size1, avatarFallback: size2, cardBody: obj6, identity: obj7, nameRow: obj8, divider: obj9, section: obj10, groupList: obj11, commandRow: obj12, rowDivider: obj13, boxTopRow: obj14, commandName: obj15, tryPill: obj16, tag: obj17, contextRow: obj18, targetRow: obj19, targetLeft: obj20, targetAvatar: size3, targetCopy: { flex: 1 }, contextMeta: obj21, footerStack: obj22, hintRow: obj23, hintCopy: { flex: 1 }, modalBackdrop: obj24, modalMenuWrap: obj25, modalMenuPanel: obj26, modalMenuItem: obj27, modalMenuItemFocused: obj28, modalMenuLeft: obj29, modalMenuBotAvatar: size4, modalMenuSeparator: obj30 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { padding: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_24 };
obj4 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, overflow: "hidden" };
obj5 = { height: nativeDefault.space.PX_80, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
size = { marginTop: -nativeDefault.space.PX_40, marginHorizontal: nativeDefault.space.PX_16, marginBottom: nativeDefault.space.PX_8, width: nativeDefault.space.PX_80, height: nativeDefault.space.PX_80, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, padding: nativeDefault.space.PX_6, alignItems: "center", justifyContent: "center" };
size1 = { width: nativeDefault.space.PX_64, height: nativeDefault.space.PX_64, borderRadius: nativeDefault.radii.round };
size2 = { width: nativeDefault.space.PX_64, height: nativeDefault.space.PX_64, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
obj6 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 };
obj7 = { gap: nativeDefault.space.PX_4 };
obj8 = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: nativeDefault.space.PX_6 };
obj9 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
obj10 = { gap: nativeDefault.space.PX_8 };
obj11 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, overflow: "hidden" };
obj12 = { paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_4 };
obj13 = { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj14 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj15 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flex: 1 };
obj16 = { height: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, alignItems: "center", justifyContent: "center" };
obj17 = { height: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
obj18 = { paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_8 };
obj19 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj20 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
size3 = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, borderRadius: nativeDefault.radii.round };
obj21 = { gap: nativeDefault.space.PX_4 };
obj22 = { gap: nativeDefault.space.PX_8 };
obj23 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8 };
obj24 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, justifyContent: "center", alignItems: "center", padding: nativeDefault.space.PX_24 };
obj25 = { width: "100%", maxWidth: 320, gap: nativeDefault.space.PX_8 };
obj26 = { borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, padding: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_4 };
obj27 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.xs };
obj28 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER };
obj29 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
size4 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, borderRadius: nativeDefault.radii.round };
obj30 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE, marginHorizontal: nativeDefault.space.PX_8, marginVertical: nativeDefault.space.PX_4 };
let closure_16 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativeBotPreview.tsx");

export default function ConjureNativeBotPreview(projectId) {
  let Text;
  let _undefined;
  let _undefined2;
  let applicationIconSource;
  let c6;
  let intl3;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let obj12;
  let obj20;
  let obj21;
  let obj27;
  let obj29;
  let obj8;
  let onTrySlashCommand;
  let previewApplicationId;
  let tmp15;
  let tmp37;
  let tmp39Result;
  let tmp44Result;
  let tmp6;
  let tmp7;
  projectId = projectId.projectId;
  ({ previewApplicationId, onTrySlashCommand } = projectId);
  dependencyMap = undefined;
  let stateFromStores;
  let id;
  let previewBot;
  c6 = undefined;
  let num;
  let ref;
  let segmentedControlState;
  const renderLiveDm = projectId.renderLiveDm;
  let tmp = closure_16();
  const tmp3 = dependencyMap;
  let obj = id;
  const width = onTrySlashCommand(1503)().width;
  const tmp5 = stateFromStores(id.useState(null), 2);
  [tmp6, tmp7] = tmp5;
  dependencyMap = tmp7;
  let obj2 = projectId(504);
  let items = [ConjureProjectStore];
  const items1 = [projectId];
  stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  const items2 = [ConjurePublishStatusStore, ConjureLastPublishStatusStore];
  const items3 = [projectId];
  const obj3 = projectId(504);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => {
    let publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    const tmp = projectId;
    if (publishStatus == null) {
      publishStatus = ConjureLastPublishStatusStore.getPublishStatus(tmp);
    }
    if (publishStatus == null) {
      publishStatus = null;
    }
    return publishStatus;
  }, items3);
  const obj4 = projectId(7836);
  const data = obj4.useApplication(previewApplicationId).data;
  id = undefined;
  if (data != null) {
    const bot = data.bot;
    if (bot != null) {
      id = bot.id;
    }
  }
  if (id == null) {
    id = previewApplicationId;
  }
  const items4 = [segmentedControlState];
  const items5 = [id];
  const tmp8Result = projectId(504);
  const stateFromStores2 = tmp8Result.useStateFromStores(items4, () => UserStore.getUser(id), items5);
  previewBot = undefined;
  if (stateFromStores1 != null) {
    previewBot = stateFromStores1.previewBot;
  }
  if (previewBot == null) {
    previewBot = null;
  }
  const items6 = [previewBot, stateFromStores];
  const memo = obj.useMemo(() => {
    const obj = conjureBotPreview;
    return obj.resolveConjureBotPreviewModel(previewBot, stateFromStores);
  }, items6);
  num = 1;
  if (memo.hasCapabilities) {
    num = 0;
  }
  [tmp15, c6] = stateFromStores(obj.useState(null), 2);
  let projectId1;
  stateFromStores(obj.useState(null), 2);
  if (tmp15 != null) {
    projectId1 = tmp15.projectId;
  }
  if (projectId1 === projectId) {
    num = tmp15.index;
  }
  ref = obj.useRef(false);
  let name;
  const resolveConjureBotDisplayName = projectId(19653).resolveConjureBotDisplayName;
  projectId(19653);
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  let name1;
  if (data != null) {
    name1 = data.name;
  }
  let intl = tmp8(1114).intl;
  const conjureBotDisplayName = resolveConjureBotDisplayName(name, name1, intl.string(tmp2(4499).gThNz6));
  let str;
  if (data != null) {
    if (data.description != null) {
      str = str2.trim();
    }
  }
  if (str == null) {
    str = "";
  }
  let icon;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    ({ id: obj7.id, icon: obj7.icon } = data);
    const obj5 = { id: null, icon: null, size: projectId(19653).CONJURE_BOT_ICON_SIZE };
    const getApplicationIconSource = tmp2(1419).getApplicationIconSource;
    onTrySlashCommand(1419);
    applicationIconSource = getApplicationIconSource(obj5);
  } else {
    applicationIconSource = undefined;
    if (stateFromStores2 != null) {
      applicationIconSource = stateFromStores2.getAvatarSource(undefined, false, tmp8(19653).CONJURE_BOT_ICON_SIZE);
    }
    if (applicationIconSource == null) {
      applicationIconSource = null;
    }
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let tmp26 = null;
  if ("guild" === install_scope) {
    let guild_id;
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    tmp26 = guild_id;
  }
  let publishState;
  if (stateFromStores1 != null) {
    publishState = stateFromStores1.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  let isConjureLiveResult = null != publishState;
  if (isConjureLiveResult) {
    const tmp8Result5 = projectId(11061);
    isConjureLiveResult = tmp8Result5.isConjureLive(publishState);
  }
  const items7 = [projectId];
  const callback = obj.useCallback((index) => {
    if (!ref.current) {
      const obj = { projectId, index };
      _undefined2(obj);
    }
  }, items7);
  const memo1 = obj.useMemo(() => {
    let intl;
    let intl2;
    const obj = { id: "profile", label: intl.string(onTrySlashCommand(_undefined[14]).JAi3el), page: null };
    intl = projectId(_undefined[13]).intl;
    const items = [obj, ];
    const obj2 = { id: "chat", label: intl2.string(onTrySlashCommand(_undefined[14]).zK5p89), page: null };
    intl2 = projectId(_undefined[13]).intl;
    items[1] = obj2;
    return items;
  }, []);
  const tmp8Result6 = projectId(9484);
  segmentedControlState = tmp8Result6.useSegmentedControlState({ items: memo1, pageWidth: width, defaultIndex: num, onSetActiveIndex: callback });
  const items8 = [num, segmentedControlState];
  const effect = obj.useEffect(() => {
    ref.current = true;
    try {
      segmentedControlState.setActiveIndex(num, false, true);
      ref.current = false;
    } catch (tmp5) {
      ref.current = false;
      throw tmp5;
    }
  }, items8);
  const items9 = [projectId, segmentedControlState, onTrySlashCommand];
  const obj6 = {
    visible: null != tmp6,
    transparent: true,
    animationType: "fade",
    onRequestClose() {
      return _undefined(null);
    },
    children: closure_13(tmp37, obj8)
  };
  obj8 = {
    style: tmp.modalBackdrop,
    onPress() {
      return _undefined(null);
    },
    children: tmp39Result
  };
  tmp39Result = null;
  const callback1 = obj.useCallback((arg0) => {
    const obj = { projectId, index: 1 };
    _undefined2(obj);
    segmentedControlState.setActiveIndex(1, true, true);
    if (onTrySlashCommand != null) {
      tmp3(arg0);
    }
  }, items9);
  const tmp36 = previewBot;
  tmp37 = c6;
  if (null != tmp6) {
    let FA2tku;
    let tmp35Result;
    const obj10 = { style: tmp.modalMenuPanel, children: items10 };
    const obj9 = { style: tmp.modalMenuWrap, children: items14 };
    const obj11 = { style: tmp.modalMenuItem, children: closure_13(Text, obj12) };
    Text = tmp8(5926).Text;
    let intl2 = tmp8(1114).intl;
    const string = intl2.string;
    if (2 === tmp6.type) {
      FA2tku = tmp2(4499).GImk55;
    } else {
      FA2tku = tmp2(4499).FA2tku;
    }
    obj12 = { variant: "body-sm/medium", color: "text-subtle", children: string(FA2tku) };
    items10 = [closure_13(ref, obj11), , ];
    const obj13 = { style: tmp.modalMenuSeparator };
    items10[1] = closure_13(ref, obj13);
    const obj14 = { style: items11, children: items13 };
    items11 = [, ];
    ({ modalMenuItem: arr12[0], modalMenuItemFocused: arr12[1] } = tmp);
    const obj15 = { style: tmp.modalMenuLeft, children: items12 };
    const obj16 = { size: "xs", color: onTrySlashCommand(575).colors.ICON_STRONG };
    const AppsIcon = tmp8(6997).AppsIcon;
    items12 = [closure_13(AppsIcon, obj16), ];
    const obj17 = { variant: "body-sm/medium", color: "text-strong", children: intl3.string(onTrySlashCommand(4499).tWZfnD) };
    const Text2 = tmp8(5926).Text;
    intl3 = tmp8(1114).intl;
    items12[1] = closure_13(Text2, obj17);
    items13 = [closure_14(ref, obj15), ];
    const obj18 = { size: "xs", color: onTrySlashCommand(575).colors.ICON_STRONG };
    const ChevronSmallRightIcon = tmp8(7889).ChevronSmallRightIcon;
    items13[1] = closure_13(ChevronSmallRightIcon, obj18);
    items10[2] = closure_14(ref, obj14);
    items14 = [closure_14(ref, obj10), ];
    const obj19 = { style: tmp.modalMenuPanel, children: closure_13(ref, obj20) };
    obj20 = { style: items15, children: closure_14(ref, obj21) };
    items15 = [, ];
    ({ modalMenuItem: arr16[0], modalMenuItemFocused: arr16[1] } = tmp);
    obj21 = { style: tmp.modalMenuLeft, children: items16 };
    if (null != applicationIconSource) {
      const obj22 = { source: applicationIconSource, style: tmp.modalMenuBotAvatar };
      tmp35Result = tmp35(tmp2(6122), obj22);
    } else {
      const obj23 = { size: "xs", color: onTrySlashCommand(575).colors.ICON_STRONG };
      const AppsIcon2 = tmp8(6997).AppsIcon;
      tmp35Result = tmp35(AppsIcon2, obj23);
    }
    items16 = [tmp35Result, ];
    const obj24 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, children: tmp6.name };
    items16[1] = closure_13(projectId(5926).Text, obj24);
    items14[1] = closure_13(ref, obj19);
    tmp39Result = tmp39(tmp40, obj9);
  }
  const tmp35Result2 = closure_13(tmp36, obj6);
  const obj25 = { style: tmp.container, children: null };
  if (memo.hasLiveDmPane) {
    const obj26 = { style: tmp.segmentedWrap, children: closure_13(projectId(9485).SegmentedControl, obj27) };
    obj27 = { state: segmentedControlState, variant: "experimental_Small" };
    const items17 = [closure_13(ref, obj26), , , ];
    const obj28 = { style: 0 === num ? tmp.container : tmp.hiddenPane, children: closure_13(NativeBotProfileCard, obj29) };
    obj29 = { displayName: conjureBotDisplayName, description: str, avatarSource: applicationIconSource, model: memo, isGuildProject: "guild" === install_scope, guildId: tmp26, isLive: isConjureLiveResult, isOutdated: "live_outdated" === publishState, standalone: false, onTrySlashCommand: callback1, onPreviewContextMenu: tmp7 };
    items17[1] = closure_13(ref, obj28);
    const obj30 = { style: 1 === num ? tmp.dmPane : tmp.hiddenPane, children: renderLiveDm() };
    items17[2] = closure_13(ref, obj30);
    items17[3] = tmp35Result2;
    obj25.children = items17;
    tmp44Result = tmp44(tmp45, obj25);
  } else {
    const obj31 = { displayName: conjureBotDisplayName, description: str, avatarSource: applicationIconSource, model: memo, isGuildProject: "guild" === install_scope, guildId: tmp26, isLive: isConjureLiveResult, isOutdated: "live_outdated" === publishState, standalone: true, onPreviewContextMenu: tmp7 };
    const items18 = [closure_13(NativeBotProfileCard, obj31), tmp35Result2];
    obj25.children = items18;
    tmp44Result = tmp44(tmp45, obj25);
  }
  return tmp44Result;
};
