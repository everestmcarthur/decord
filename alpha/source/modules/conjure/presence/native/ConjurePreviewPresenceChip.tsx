// Module ID: 19103
// Function ID: 19104
// Name: ConjurePreviewPresenceChip
// Dependencies: [19, 17, 1071, 21, 5398, 575, 19081, 5978, 19080, 16445, 1114, 4499, 5599, 15336, 1189, 5926, 2]
// Exports: default

// Module 19103 (ConjurePreviewPresenceChip)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
const StatusTypes = Constants.StatusTypes;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, rowInSheet: { alignItems: "flex-start" }, chip: obj3, chipInline: obj4, label: { flexShrink: 1 } };
obj2 = { alignItems: "center", paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, maxWidth: "100%", minHeight: nativeDefault.space.PX_32, paddingStart: nativeDefault.space.PX_6, paddingEnd: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { flexShrink: 1, maxWidth: "50%", minHeight: nativeDefault.space.PX_40 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx");

export default function ConjurePreviewPresenceChip(project) {
  let collaborators;
  let currentUser;
  let isMobileOnline;
  let isVROnline;
  let items2;
  let localActivity;
  let status;
  let streaming;
  let tmp2Result5;
  project = project.project;
  const previewApplicationId = project.previewApplicationId;
  const previewFrameId = project.previewFrameId;
  let flag = project.inline;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = project.inSheet;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const onBeforeOpen = project.onBeforeOpen;
  currentUser = undefined;
  localActivity = undefined;
  const tmp = closure_8();
  let tmp2 = project;
  let obj = project(previewFrameId[6]);
  const conjurePreviewPresences = obj.useConjurePreviewPresences(project.id, previewApplicationId);
  ({ currentUser, localActivity, collaborators } = conjurePreviewPresences);
  let closure_4 = tmp5;
  if (!(null != localActivity && null != currentUser)) {
    const first = collaborators[0];
    let user;
    if (first != null) {
      user = first.user;
    }
    currentUser = user;
  }
  if (!(null != localActivity && null != currentUser)) {
    const first1 = collaborators[0];
    let activity;
    if (first1 != null) {
      activity = first1.activity;
    }
    if (activity == null) {
      activity = null;
    }
    localActivity = activity;
  }
  let id;
  const useConjurePreviewTargetStatus = tmp2(tmp3[6]).useConjurePreviewTargetStatus;
  tmp2(previewFrameId[6]);
  if (currentUser != null) {
    id = currentUser.id;
  }
  const conjurePreviewTargetStatus = useConjurePreviewTargetStatus(id, tmp5, project.guild_id);
  ({ status, streaming, isMobileOnline, isVROnline } = conjurePreviewTargetStatus);
  const items = [null != localActivity && null != currentUser, onBeforeOpen, previewApplicationId, previewFrameId, project.id, localActivity, currentUser];
  if (null != currentUser) {
    if (null != localActivity) {
      let combined;
      const text = previewApplicationId(tmp3[9])(localActivity).text;
      tmp2(previewFrameId[6]);
      if (null != localActivity && null != currentUser) {
        let str2 = "";
        if (null != text) {
          str2 = "";
          if ("" !== text) {
            const _HermesInternal = HermesInternal;
            str2 = "" + text + " ";
          }
        }
        const _HermesInternal2 = HermesInternal;
        combined = "" + str2 + tmp31;
      } else {
        const intl = tmp2(tmp3[10]).intl;
        const formatToPlainString = intl.formatToPlainString;
        const obj2 = { name: tmp2Result5.getName(currentUser) };
        const prop = tmp29(tmp3[11])["N+hGq1"];
        tmp2Result5 = tmp2(previewFrameId[12]);
        combined = formatToPlainString(prop, obj2);
      }
      let STREAMING = status;
      const humanizeStatus = tmp2(tmp3[12]).humanizeStatus;
      tmp2(previewFrameId[12]);
      if (streaming) {
        STREAMING = currentUser.STREAMING;
      }
      const obj3 = { isMobile: isMobileOnline, isVR: isVROnline };
      const humanizeStatusResult = humanizeStatus(STREAMING, obj3);
      const intl2 = tmp2(tmp3[10]).intl;
      const obj4 = { summary: combined };
      const formatToPlainStringResult = intl2.formatToPlainString(previewApplicationId(previewFrameId[11]).kVsMwh, obj4);
      let combined1 = formatToPlainStringResult;
      if (null != humanizeStatusResult) {
        const _HermesInternal3 = HermesInternal;
        combined1 = "" + formatToPlainStringResult + ", " + humanizeStatusResult;
      }
      const items1 = [tmp.chip, ];
      let chipInline = flag;
      const tmp24 = closure_7;
      const tmp29Result = previewApplicationId(previewFrameId[13]);
      if (flag) {
        chipInline = tmp.chipInline;
      }
      const obj5 = { style: items1, onPress: tmp13, accessibilityRole: "button", accessibilityLabel: combined1, children: items2 };
      items1[1] = chipInline;
      const obj6 = { size: tmp2(previewFrameId[14]).AvatarSizes.XXSMALL, user: currentUser, guildId: project.guild_id, status, streaming, isMobileOnline, isVROnline, autoStatusCutout: true, animate: false };
      const Avatar = tmp2(tmp3[14]).Avatar;
      items2 = [localActivity(Avatar, obj6), ];
      const obj7 = { variant: "body-xs/semibold", color: "text-default", lineClamp: 1, maxFontSizeMultiplier: 2, style: tmp.label, children: combined };
      items2[1] = localActivity(tmp2(previewFrameId[15]).Text, obj7);
      const tmp24Result = tmp24(tmp29Result, obj5);
      let tmp26Result = tmp24Result;
      const tmp26 = localActivity;
      if (!flag) {
        const obj8 = { style: flag2 ? tmp.rowInSheet : tmp.row, children: tmp24Result };
        tmp26Result = tmp26(closure_4, obj8);
      }
      return tmp26Result;
    }
  }
  return null;
};
