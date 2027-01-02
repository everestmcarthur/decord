// Module ID: 11418
// Function ID: 11419
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5399, 8063, 11393, 11419, 21, 575, 5398, 1383, 1114, 4499, 5917, 11420, 8272, 7988, 7987, 11484, 11487, 11395, 11489, 11486, 11397, 11491, 11492, 5909, 5919, 11290, 7574, 11208, 11485, 11496, 11171, 11210, 504, 11396, 11215, 11403, 11498, 11500, 11502, 11504, 5835, 11334, 11506, 11507, 11509, 11511, 10252, 10274, 11514, 11522, 11524, 5431, 11029, 5599, 11526, 11415, 5407, 11527, 5926, 5940, 11528, 7146, 11532, 11545, 11549, 11554, 11555, 2]
// Exports: default

// Module 11418 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl16 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5909 */;
import useToken from "useToken" /* 5917 */;
import react_native from "react-native" /* 5919 */;
import Text_Text from "Text/Text" /* 5926 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10274 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 11208 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11215 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11290 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 11334 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 11395 */;
import conjurePickedFiles from "conjurePickedFiles" /* 11396 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 11397 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11419 */;
import conjureComposerPills from "conjureComposerPills" /* 11484 */;
import conjureMentions from "conjureMentions" /* 11485 */;
import ChatInputParser from "ChatInputParser" /* 11486 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 11489 */;
import ImagesIcon from "ImagesIcon" /* 11498 */;
import FileUpIcon from "FileUpIcon" /* 11500 */;
import BrowserPlusIcon from "BrowserPlusIcon" /* 11502 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 11504 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 11506 */;
import StopIcon from "StopIcon" /* 11507 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 11509 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 11511 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 11526 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8063 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 11393 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let c1, c3, c4, closure_21, getItemKey, map, nativeEvent, set;

let StyleSheet;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let num;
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
let tmp;
const RunAfterInteractionsUtils = tmp(7574);
function trailingItemKey(key) {
  return key.key;
}
function ConjureNativeDraftTile(draft) {
  let WarningIcon;
  let contentType2;
  let formatToPlainStringResult;
  let formatToPlainStringResult1;
  let intl5;
  let obj10;
  let obj21;
  let obj8;
  let str2;
  let tmp11Result;
  let tmp14;
  draft = draft.draft;
  const onOpen = draft.onOpen;
  const onRemove = draft.onRemove;
  const tmp = closure_18();
  const contentType = draft.contentType;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const startsWithResult = contentType.startsWith("image/");
  const items = [onOpen, draft.localId];
  const items1 = [onRemove, draft.localId];
  const callback = react.useCallback(() => onOpen(draft.localId), items);
  const callback1 = react.useCallback(() => onRemove(draft.localId), items1);
  const obj2 = { itemKey: String(draft.localId), uri: str2, fileName: draft.name, isImage: startsWithResult, isVideo: contentType2.startsWith("video/"), accessibilityLabel: formatToPlainStringResult, accessibilityHint: formatToPlainStringResult1, removeAccessibilityLabel: intl5.formatToPlainString(intl16.t.FxKgb3, obj8), onPress: tmp14, onRemove: callback1, children: tmp11Result };
  const ImageCarouselTile = tmp2(11420).ImageCarouselTile;
  str2 = draft.previewUrl;
  if (str2 == null) {
    str2 = "";
  }
  contentType2 = draft.contentType;
  if ("uploading" === draft.status) {
    const intl3 = tmp2(1114).intl;
    const obj3 = { name: draft.name };
    formatToPlainStringResult = intl3.formatToPlainString(tmp4(4499).MWTYwv, obj3);
  } else if (null != draft.errorText) {
    const intl2 = tmp2(1114).intl;
    const obj5 = { name: null, error: null };
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(tmp4(4499).U2WbGx, obj5);
  } else {
    const intl = tmp2(1114).intl;
    const obj6 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1114).t.MJHFt9, obj6);
  }
  formatToPlainStringResult1 = undefined;
  if (startsWithResult && null != draft.previewUrl && "" !== draft.previewUrl) {
    const intl4 = tmp2(1114).intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult1 = intl4.formatToPlainString(tmp4(4499).GtNukg, obj7);
  }
  intl5 = tmp2(1114).intl;
  tmp14 = undefined;
  obj8 = { name: draft.name };
  if (startsWithResult && null != draft.previewUrl && "" !== draft.previewUrl) {
    tmp14 = callback;
  }
  if ("uploading" === draft.status) {
    const obj9 = { style: tmp.draftOverlay, children: authStore2(metroRequire, obj10) };
    obj10 = { size: "small", color: token };
    tmp11Result = tmp11(metroImportAll, obj9);
  } else {
    tmp11Result = null;
    if ("error" === draft.status) {
      const obj11 = { style: tmp.draftOverlay, children: authStore2(WarningIcon, obj21) };
      obj21 = { size: "sm", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
      WarningIcon = tmp2(8272).WarningIcon;
      tmp11Result = tmp11(metroImportAll, obj11);
    }
  }
  return authStore2(ImageCarouselTile, obj2);
}
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, StyleSheet, View: metroImportAll } = react_native2);
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
let result = (PX_32 - 20) / 2;
let createStyles = createStyles_mod;
let obj = { pill: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND, color: nativeDefault.colors.MENTION_FOREGROUND, borderRadius: nativeDefault.radii.xs };
let closure_17 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, boxShadow: obj5, box: obj6, boxFocused: obj7, boxSending: obj8, sendingStatus: obj9, replyBar: obj10, replyTarget: obj11, replyPreview: { flex: 1 }, boxContents: obj12, inputRow: obj13, actionsRow: obj14, actionsAccessory: { flex: 1, flexDirection: "row", alignItems: "center" }, input: { flex: 1, paddingHorizontal: num }, prefixPill: obj15, clearPromptButton: size, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, archiveHint: obj16, archiveHintText: { flex: 1 }, draftOverlay: obj17, actionButton: size1, trailingButton: size2, trailingSlot: { width: PX_32, height: PX_32, alignItems: "center", justifyContent: "center" }, sendButtonActive: obj18, sendIconActive: size3, sendingButton: obj19 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj7 = { borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj8 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj9 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_6 };
obj10 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj11 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj12 = { padding: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_10 };
obj13 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_6 };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
num = 0;
if (!PlatformUtils.isIOS()) {
  num = nativeDefault.space.PX_6;
}
obj15 = { alignItems: "center", justifyContent: "center", minWidth: nativeDefault.space.PX_24, minHeight: nativeDefault.space.PX_24, marginTop: nativeDefault.space.PX_4, marginStart: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT };
size = { width: nativeDefault.space.PX_24, height: 20, marginTop: result, alignItems: "center", justifyContent: "center" };
obj16 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj17 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
size1 = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
size2 = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
obj18 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
size3 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT };
obj19 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_18 = createStyles(obj3);
let c21 = 1;
size = size_mod;
const result1 = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  let CircleXIcon;
  let CircleXIcon2;
  let Text4;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let aiPaused;
  let boxFocused;
  let c37;
  let c38;
  let callback18Result;
  let canSend;
  let children;
  let closure_19;
  let initialPrompt;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl2;
  let intl3;
  let intl4;
  let intl7;
  let intl8;
  let intl9;
  let items40;
  let items45;
  let items46;
  let items48;
  let items49;
  let items50;
  let items51;
  let items52;
  let items53;
  let items54;
  let items55;
  let num;
  let obj20;
  let obj24;
  let obj26;
  let obj29;
  let obj34;
  let obj36;
  let obj7;
  let obj8;
  let onJumpToReplying;
  let placeholder;
  let queued;
  let stackedAccessory;
  let stringResult;
  let tmp100;
  let tmp103;
  let tmp127Result4;
  let tmp22;
  let tmp34;
  let tmp44;
  let tmp56Result5;
  projectId = projectId.projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  let onSend = projectId.onSend;
  let replyingTo = projectId.replyingTo;
  if (replyingTo === undefined) {
    replyingTo = null;
  }
  const onCancelReply = projectId.onCancelReply;
  ({ queued, onJumpToReplying } = projectId);
  if (queued === undefined) {
    queued = [];
  }
  const confirmBeforeSend = projectId.confirmBeforeSend;
  const onInterrupt = projectId.onInterrupt;
  const onDraftHasTextChange = projectId.onDraftHasTextChange;
  let flag = projectId.hidden;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = projectId.screenFocused;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const onImport = projectId.onImport;
  const onImportHeldFile = projectId.onImportHeldFile;
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, initialPrompt } = projectId);
  let flag3 = projectId.clearable;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = projectId.sending;
  if (flag4 === undefined) {
    flag4 = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  closure_18 = undefined;
  getItemKey = undefined;
  let conjureAgentHiddenMode;
  let str;
  let closure_22;
  let closure_23;
  let callback;
  let pill;
  let callback1;
  let closure_29;
  let c30;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_34;
  let closure_35;
  let memo;
  c37 = undefined;
  c38 = undefined;
  let callback2;
  let ref3;
  let first2;
  let closure_42;
  let callback3;
  let closure_44;
  let ref4;
  let current;
  let ref2;
  let ref5;
  let conjureStoredAttachments;
  let memo1;
  let closure_51;
  let closure_52;
  let start;
  let closure_54;
  let callback8;
  let callback9;
  let memo3;
  let onOpen;
  let callback10;
  let callback12;
  let callback13;
  let closure_62;
  let sendable;
  let callback14;
  let callback16;
  let token;
  let callback18;
  let c68;
  let first3;
  let localId;
  let closure_71;
  let ref = projectId.ref;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !flag4;
  }
  let tmp2 = null != onSendFiles;
  closure_18 = tmp2;
  let tmp3 = canSend;
  if (tmp3) {
    let tmp4 = tmp2;
    if (!tmp4) {
      let tmp5 = projectId;
      let tmp6 = onSend;
      let obj = projectId(onSend[17]);
      tmp4 = !obj.isPendingNativeCreateId(projectId);
    }
    tmp3 = tmp4;
  }
  getItemKey = tmp3;
  const tmp7 = projectId;
  let tmp8 = onSend;
  let obj2 = projectId(onSend[18]);
  let tmp9 = !tmp2;
  conjureAgentHiddenMode = tmp9;
  if (!tmp2) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  let obj3 = confirmBeforeSend;
  let tmp11 = onCancelReply;
  const first = onCancelReply(confirmBeforeSend.useState(() => {
    const draft = ConjureComposerDraftStore.getDraft(projectId);
    let tmp3 = draft;
    const decodeConjurePills = conjureComposerPills.decodeConjurePills;
    conjureComposerPills;
    if ("" === draft) {
      tmp3 = draft;
      if (null != initialPrompt) {
        tmp3 = initialPrompt;
      }
    }
    return decodeConjurePills(tmp3);
  }), 1)[0];
  const tmp13 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp13[0];
  closure_22 = tmp13[1];
  const tmp7Result = tmp7(tmp8[20]);
  const conjureLinkPrefetch = tmp7Result.useConjureLinkPrefetch(str);
  closure_23 = confirmBeforeSend.useRef(first.pills);
  ref = confirmBeforeSend.useRef(str);
  let items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    ref.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const setComposerDraft = ConjureChatActionCreators.setComposerDraft;
    ConjureChatActionCreators;
    const obj = conjureComposerPills;
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_23.current));
    closure_22(current);
  }, items1);
  let tmp17 = canSend();
  pill = tmp17;
  ref2 = confirmBeforeSend.useRef(false);
  let items2 = [tmp17];
  callback1 = confirmBeforeSend.useCallback((arr, arg1) => {
    if (null != arg1) {
      const updateTextBlocks = ChatInputNativeCommandsDefault.updateTextBlocks;
      current = ref1.current;
      ChatInputNativeCommandsDefault;
      const conjurePillNodes = conjureComposerPills.conjurePillNodes;
      const current2 = closure_23.current;
      conjureComposerPills;
      const obj = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj.convertToNativeStyle(pill.pill)), arg1);
    } else {
      ref2.current = true;
    }
  }, items2);
  const tmp19 = "" !== str.trim();
  closure_29 = tmp19;
  let items3 = [tmp19, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_29);
    }
    return tmpResult;
  }, items3);
  [num, tmp22] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c30 = tmp22;
  const tmp21 = onCancelReply(confirmBeforeSend.useState(null), 2);
  ref1 = confirmBeforeSend.useRef(null);
  let tmp24 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp24[0] !== projectId) {
    tmp24[1](projectId);
    tmp22(null);
  }
  const items4 = [projectId, initialPrompt];
  const effect2 = obj3.useEffect(() => {
    let draft = ConjureComposerDraftStore.getDraft(projectId);
    const decodeConjurePills = conjureComposerPills.decodeConjurePills;
    conjureComposerPills;
    if ("" === draft && null != initialPrompt && "" !== initialPrompt) {
      draft = initialPrompt;
    }
    const decodeConjurePillsResult = decodeConjurePills(draft);
    closure_23.current = decodeConjurePillsResult.pills;
    closure_22(decodeConjurePillsResult.text);
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, decodeConjurePillsResult.text);
    const tmp11 = ref1;
    if ("" === draft && null != initialPrompt && "" !== initialPrompt) {
      const tmp10Result = ChatInputNativeCommandsDefault;
      tmp10Result.setSelectedRange(tmp11.current, decodeConjurePillsResult.text.length, 0);
    }
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj3.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = ChatInputNativeCommandsDefault;
      obj.blur(ref1.current);
    }
  }, items5);
  const tmp7Result12 = tmp7(tmp8[24]);
  conjureAttachmentDraftList = tmp7Result12.useConjureAttachmentDraftList(projectId, "chat");
  const tmp11Result = tmp11(obj3.useState([]), 2);
  first1 = tmp11Result[0];
  closure_34 = tmp11Result[1];
  closure_35 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_35.current = first1;
  }, items6);
  const items7 = [tmp2, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
    let mapped;
    const tmp = closure_18;
    if (tmp) {
      mapped = first1.map((localId) => {
        let errorText;
        let file;
        ({ file, errorText } = localId);
        const obj = { localId: localId.localId, name: file.name, contentType: file.contentType, status: str, errorText, previewUrl: file.uri };
        str = "ready";
        if (null != errorText) {
          str = "error";
        }
        return obj;
      });
    } else {
      mapped = conjureAttachmentDraftList;
    }
    return mapped;
  }, items7);
  [boxFocused, c37] = tmp11(obj3.useState(false), 2);
  tmp11(obj3.useState(false), 2);
  [tmp34, c38] = tmp11(obj3.useState(null), 2);
  tmp11(obj3.useState(null), 2);
  callback2 = obj3.useCallback(() => {
    const obj = ChatInputNativeCommandsDefault;
    obj.focus(ref1.current);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.openSystemKeyboard(ref1.current);
  }, []);
  const items8 = [focusRequest, callback2];
  const effect5 = obj3.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items8);
  ref3 = obj3.useRef(null);
  const effect6 = obj3.useEffect(() => () => {
    current = ref.current;
    let cancelResult;
    if (current != null) {
      cancelResult = current.cancel();
    }
    return cancelResult;
  }, []);
  const tmp11Result6 = tmp11(obj3.useState(null), 2);
  first2 = tmp11Result6[0];
  closure_42 = tmp11Result6[1];
  const items9 = [callback, callback1];
  callback3 = obj3.useCallback((arg0, arg1) => {
    callback(arg0);
    closure_42(arg1);
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, arg0);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.setSelectedRange(ref1.current, arg1, 0);
    callback1(arg0);
  }, items9);
  closure_44 = obj3.useRef(first2);
  const items10 = [first2];
  const effect7 = obj3.useEffect(() => {
    closure_44.current = first2;
  }, items10);
  ref4 = obj3.useRef(null);
  const items11 = [callback3];
  const callback4 = obj3.useCallback(() => {
    ref3.current = null;
    return (arg0) => {
      let current1;
      let head;
      let sum;
      let tail;
      if (null == ref3.current) {
        if ("" !== arg0) {
          let length = ref2.current;
          if (length == null) {
            length = ref.current.length;
          }
          const obj = { head: current.slice(0, length), tail: current1.slice(length) };
          current = ref.current;
          current1 = ref.current;
          ref3.current = obj;
        }
      }
      ({ head, tail } = ref3.current);
      const obj2 = projectId(onSend[25]);
      result = obj2.conjureDictationPadding(head, tail);
      let combined = head;
      const suffix = result.suffix;
      if ("" !== arg0) {
        const _HermesInternal = HermesInternal;
        combined = "" + head + tmp5 + arg0;
      }
      const tmp8 = callback3;
      if ("" === arg0) {
        sum = head + tail;
      } else {
        const _HermesInternal2 = HermesInternal;
        sum = "" + combined + suffix + tail;
      }
      tmp8(sum, combined.length);
    };
  }, items11);
  let obj4 = { beginInsertion: callback4, projectId, visible: tmp44 };
  tmp44 = !flag;
  const useConjureDictation = tmp7(tmp8[26]).useConjureDictation;
  tmp7(tmp8[26]);
  if (!flag) {
    tmp44 = flag2;
  }
  const conjureDictation = useConjureDictation(obj4);
  current = tmp46;
  ref2 = obj3.useRef(null);
  ref5 = obj3.useRef(false);
  const items12 = ["idle" !== conjureDictation.phase];
  const effect8 = obj3.useEffect(() => {
    current = ref5.current;
    const tmp = ref5;
    if (current) {
      current = !current;
    }
    if (current) {
      const obj = useIsScreenReaderEnabled;
      current = obj.getIsScreenReaderEnabled();
    }
    if (current) {
      const obj3 = { ref: ref2 };
      const obj2 = react_native;
      result = obj2.setAccessibilityFocus(obj3);
    }
    tmp.current = current;
  }, items12);
  let tmp50 = !flag;
  const useConjureComposerPrefill = tmp7(tmp8[29]).useConjureComposerPrefill;
  tmp7(tmp8[29]);
  if (!flag) {
    tmp50 = !tmp46;
  }
  const conjureComposerPrefill = useConjureComposerPrefill(projectId, tmp50, (arg0) => {
    const obj = conjureComposerPrefill2;
    result = obj.conjureComposerPrefilledDraft(ref.current, arg0);
    callback3(result, result.length);
    const tmp4 = canSend;
    if (tmp4) {
      current = ref3.current;
      const tmp5 = ref3;
      if (current != null) {
        current.cancel();
      }
      const tmpResult = RunAfterInteractionsUtils;
      tmp5.current = tmpResult.runAfterInteractions(callback2);
    }
  });
  const items13 = [callback, str, callback1, "idle" !== conjureDictation.phase];
  const callback5 = obj3.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const callback6 = obj3.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (ref2.current) {
      tmp.current = nativeEvent.text !== ref.current;
      const obj = ChatInputNativeCommandsDefault;
      obj.updateTextBlocks(ref1.current, [], nativeEvent.editId);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    const tmp9 = current && null != ref4.current;
    if (!tmp9) {
      if (nativeEvent.text !== str) {
        callback(nativeEvent.text);
        callback1(nativeEvent.text, nativeEvent.editId);
      }
      let end = null;
      const tmp17 = closure_42;
      if (nativeEvent.start === nativeEvent.end) {
        end = nativeEvent.end;
      }
      tmp17(end);
    }
  }, items13);
  const tmp7Result15 = tmp7(tmp8[31]);
  conjureStoredAttachments = tmp7Result15.useConjureStoredAttachments(projectId);
  const items14 = [str, first2, canSend, flag, tmp2, "idle" !== conjureDictation.phase];
  memo1 = obj3.useMemo(() => {
    result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_18) {
            result = null;
            if (!current) {
              const obj = conjureMentions;
              result = obj.findConjureMentionQuery(str, tmp);
            }
          }
        }
      }
    }
    return result;
  }, items14);
  let text;
  const tmp57 = running(tmp8[33]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp57Result = tmp57(projectId, text);
  closure_51 = tmp57Result;
  let str2 = null;
  const tmp56Result = running(tmp8[33]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp56ResultResult = tmp56Result(projectId, str2, false);
  closure_52 = tmp56ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items15 = [start, projectId];
  const effect9 = obj3.useEffect(() => {
    if (null != start) {
      const obj = conjureStoredAttachments2;
      conjureStoredAttachments = obj.fetchConjureStoredAttachments(projectId);
    }
  }, items15);
  const items16 = [memo1, tmp57Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_51, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items16);
  const items17 = [memo1, callback3, str, callback1, projectId];
  const callback7 = obj3.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      current = closure_23.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        const obj = projectId(onSend[19]);
        name = obj.conjureUserPillLabel(kind.user.id);
      } else {
        name = kind.file.name;
      }
      const obj2 = projectId(onSend[19]);
      const conjurePillTextResult = obj2.conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: conjureFilePillIconResult };
      conjureFilePillIconResult = null;
      set = current.set;
      if ("user" !== kind.kind) {
        const obj4 = projectId(onSend[19]);
        conjureFilePillIconResult = obj4.conjureFilePillIcon();
      }
      result = set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, tmp.start) + combined1;
      callback3(sum + str.slice(memo1.end), memo1.start + combined1.length);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[34]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const obj5 = projectId(onSend[35]);
        const attachmentUrl = obj5.getAttachmentUrl(current, kind.file.id);
        attachmentUrl.then((icon) => {
          const value = current.get(running);
          if (null != value) {
            value.icon = icon;
            callback1(ref.current);
          }
        }, () => {

        });
      }
    }
  }, items17);
  const items18 = [onImport];
  const tmp7Result16 = tmp7(tmp8[36]);
  const stateFromStores = tmp7Result16.useStateFromStores(items18, () => onImport.useReducedMotion);
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(focusRequest, num));
  const bound = Math.max(tmp66, minResult);
  const tmp69 = closure_18();
  closure_54 = tmp69;
  const items19 = [projectId, tmp2, first1.length];
  callback8 = obj3.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_18) {
        let tmp4 = first1;
        length = first1.length;
      } else {
        let tmp = projectId;
        let tmp2 = onSend;
        let obj = projectId(onSend[24]);
        let tmp3 = substr;
        length = obj.getConjureAttachmentDrafts(substr, "chat").length;
      }
      const diff = projectId(onSend[34]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[12]).intl;
        const formatToPlainString = intl.formatToPlainString;
        let obj2 = { count: projectId(onSend[34]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        const Q0aCVZ = running(onSend[13]).Q0aCVZ;
        _undefined3(formatToPlainString(Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_18) {
        closure_34((arg0) => {
          const items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: +closure_21, file, errorText: result };
              closure_21 = tmp + 1;
              result = undefined;
              if (null != file.size) {
                const obj2 = substr(closure_1_2[34]);
                const tmp3 = substr;
                const tmp4 = closure_1_2;
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  const tmp3Result = tmp3(tmp4[24]);
                  result = tmp3Result.conjureAttachmentTooLargeText(file.contentType);
                }
              }
              return obj;
            })
          ];
          return items;
        });
      } else {
        const mapped = arr.map((name) => {
          let obj4;
          let obj6;
          let tmpResult;
          let closure_0 = name;
          let obj = { name: name.name, contentType: name.contentType, previewUrl: name.uri };
          if (null != name.size) {
            let obj3;
            const obj2 = substr(onSend[34]);
            const tmp = substr;
            const tmp2 = onSend;
            if (!obj2.isConjureAttachmentWithinLimit(name.size, name.contentType)) {
              obj3 = { draft: obj4 };
              obj4 = { status: "error", errorText: tmpResult.conjureAttachmentTooLargeText(name.contentType) };
              const merged = Object.assign(obj);
              tmpResult = tmp(tmp2[24]);
            }
            return obj3;
          }
          const obj5 = {
            draft: obj6,
            upload() {
              const obj = projectId(onSend[37]);
              return obj.uploadConjurePickedFile(substr, name);
            }
          };
          obj6 = { status: "uploading" };
          const merged1 = Object.assign(obj);
          obj3 = obj5;
        });
        let obj3 = projectId(onSend[24]);
        result = obj3.addConjureAttachmentDrafts(substr, "chat", mapped);
      }
    }
  }, items19);
  const items20 = [projectId, tmp2];
  callback9 = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    const tmp = closure_18;
    if (tmp) {
      closure_34((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const obj = conjureAttachmentDrafts;
      result = obj.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items20);
  const items21 = [memo];
  memo3 = obj3.useMemo(() => memo.filter((previewUrl) => {
    let startsWithResult = null != previewUrl.previewUrl && "" !== previewUrl.previewUrl;
    if (startsWithResult) {
      const contentType = previewUrl.contentType;
      startsWithResult = contentType.startsWith("image/");
    }
    return startsWithResult;
  }), items21);
  const items22 = [memo3];
  onOpen = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    const arr = memo3;
    if (findIndexResult >= 0) {
      const obj = openConjureNativeImages;
      result = obj.openConjureNativeImageUris(arr.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })), findIndexResult, { shareable: false, disableDownload: true });
    }
  }, items22);
  const items23 = [callback8];
  callback10 = obj3.useCallback(replyingTo(function*(arg0, value) {
    let c2;
    let closure_0;
    if (onSend === 2) {
      onSend = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        onSend = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            onSend = 3;
            throw value;
          } else if (arg0 === 2) {
            onSend = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            projectId = callback8;
            c1 = 1;
            const obj2 = projectId(onSend[37]);
            onSend = 1;
            const obj5 = { value: obj2.pickConjurePhotos("mixed", projectId(onSend[34]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          onSend = 3;
          throw value;
        } else if (arg0 === 2) {
          onSend = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          projectId(value);
          onSend = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp9) {
        onSend = 3;
        throw tmp9;
      }
    }
  }), items23);
  const items24 = [callback8, tmp3];
  const callback11 = obj3.useCallback((nativeEvent) => {
    let obj2;
    let type;
    let url;
    ({ url, type } = nativeEvent.nativeEvent);
    const tmp = closure_19;
    if (tmp) {
      const obj = { uri: url, name: obj2.pickedName(url, null), contentType: type, size: null };
      obj2 = conjurePickedFiles;
      const tmp2 = callback8;
      if (type == null) {
        type = "application/octet-stream";
      }
      const items = [obj];
      tmp2(items);
    }
  }, items24);
  const items25 = [callback8];
  callback12 = obj3.useCallback(replyingTo(function*(arg0, value) {
    let c2;
    let closure_0;
    if (c3 === 2) {
      c3 = 3;
      str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        let tmp;
        c3 = 2;
        if (0 === onSend) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp4;
            tmp = undefined;
            let obj2 = tmp(onSend[39]);
            onSend = 1;
            c3 = 1;
            const obj5 = { value: obj2.handleDocumentSelection({ pickMultiple: true }), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          let obj = { value, done: true };
          return obj;
        } else {
          tmp = value;
          if (null != tmp) {
            closure_129_55(tmp.map((uri) => {
              let obj2;
              const obj = { uri: uri.uri, name: obj2.pickedName(uri.uri, uri.name), contentType: str, size };
              str = uri.type;
              obj2 = closure_1_0(closure_1_2[37]);
              if (str == null) {
                str = "application/octet-stream";
              }
              size = uri.size;
              if (size == null) {
                size = null;
              }
              return obj;
            }));
          }
          c3 = 3;
          return { value: "Icon", done: null };
        }
      } catch (tmp15) {
        c3 = 3;
        throw tmp15;
      }
    }
  }), items25);
  const items26 = [onSendToOtherProjects, callback];
  callback13 = obj3.useCallback(() => {
    current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[32]).withConjureMentionNames;
      const tmp4 = projectId(onSend[32]);
      let obj = projectId(onSend[19]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_23.current)), function() {
        current = ref2.current || ref.current !== current;
        if (!current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_23.current = new Map();
          map = new Map();
          callback("");
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(ref1.current, "");
        }
      });
    }
  }, items26);
  const items27 = [callback10, callback12, onImport, onSendToOtherProjects, callback13];
  const memo4 = obj3.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    const obj = { label: intl.string(_modDef4499["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback10 };
    intl = intl16.intl;
    const items = [obj, ];
    const obj2 = { label: intl2.string(_modDef4499.hFS71Z), IconComponent: FileUpIcon.FileUpIcon, action: callback12 };
    intl2 = intl16.intl;
    items[1] = obj2;
    const items1 = [items];
    if (null != onImport) {
      const push = items1.push;
      const obj3 = { label: intl3.string(_modDef4499["p/k5i7"]), IconComponent: BrowserPlusIcon.BrowserPlusIcon, action: tmp4 };
      intl3 = tmp(1114).intl;
      const items2 = [obj3];
      push(items2);
    }
    if (null != onSendToOtherProjects) {
      const push2 = items1.push;
      const obj4 = { label: intl4.string(_modDef4499["5HmLrK"]), IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, action: callback13 };
      intl4 = tmp(1114).intl;
      const items3 = [obj4];
      push2(items3);
    }
    return items1;
  }, items27);
  const everyResult = memo.every((status) => "ready" === status.status);
  let trimmed = str.trim();
  let tmp82 = "" !== trimmed && !(null != initialPrompt && trimmed === initialPrompt.trim());
  null != initialPrompt && trimmed === initialPrompt.trim();
  const tmp73 = replyingTo;
  if (!tmp82) {
    if (!tmp2) {
      tmp9 = memo.length > 0;
    }
    tmp82 = tmp9;
  }
  closure_62 = tmp82;
  sendable = tmp83;
  const items28 = [callback];
  callback14 = obj3.useCallback(() => {
    closure_23.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
  }, items28);
  const items29 = [flag4, callback14, callback2];
  const items30 = [callback2, callback, callback14, projectId, initialPrompt];
  const callback15 = obj3.useCallback(() => {
    const tmp = flag4;
    if (!tmp) {
      callback14();
      callback2();
    }
  }, items29);
  const imperativeHandle = obj3.useImperativeHandle(ref, () => {
    let obj = {
      focus: callback2,
      blur() {
        const obj = running(onSend[22]);
        return obj.blur(ref3.current);
      },
      clear() {
        ref4.current = [];
        ref2.current = "";
        closure_1_34([]);
        callback14();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        const tmp = projectId;
        let obj = projectId(onSend[19]);
        let tmp3 = ref2;
        let tmp4 = ref;
        str = obj.encodeConjurePills(ref2.current, ref.current);
        const trimmed = str.trim();
        const tmp6 = null != initialPrompt && trimmed === initialPrompt.trim();
        "" !== trimmed && !tmp6 && trimmed !== current.trim();
        if (flag) {
          const tmp17 = "" === trimmed || tmp6;
          if (tmp17) {
            const tmpResult = tmp(onSend[21]);
            tmpResult.setComposerDraft(closure_1_0, "");
          }
        }
        tmp4.current = new Map();
        tmp3.current = current;
        new Map();
        callback(current);
        let obj2 = running(tmp2[22]);
        obj2.setText(ref3.current, current);
        _undefined3(null);
        if (null != arr) {
          const mapped = arr.map((file) => {
            const obj = { localId: +closure_21, file, errorText: result };
            closure_21 = tmp + 1;
            result = undefined;
            if (null != file.size) {
              const obj2 = closure_1_0(closure_1_2[34]);
              const tmp3 = closure_1_0;
              const tmp4 = closure_1_2;
              if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                const tmp3Result = tmp3(tmp4[24]);
                result = tmp3Result.conjureAttachmentTooLargeText(file.contentType);
              }
            }
            return obj;
          });
          ref4.current = mapped;
          closure_1_34(mapped);
        }
      },
      replaceText(arg0) {
        ref.current = new Map();
        new Map();
        callback(arg0);
        const obj = running(onSend[22]);
        obj.setText(ref3.current, arg0);
        callback2();
      }
    };
    return obj;
  }, items30);
  const items31 = [onSend, replyingTo, onCancelReply, confirmBeforeSend, onSendFiles, first1, projectId, canSend && tmp82 && everyResult, str, tmp56ResultResult, conjureAgentHiddenMode, callback14];
  callback16 = obj3.useCallback(() => {
    function commitSend() {
      return obj(...arguments);
    }
    let obj = function _commitSend() {
      obj = _asyncToGenerator(async (arg0, value) => {
        if (c2 === 2) {
          c2 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "Icon", done: null };
          }
        } else {
          try {
            c2 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c2 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_0 = tmp;
                if (null == closure_1_12) {
                  const obj3 = conjureTypedMentions(commitSend[24]);
                  result = obj3.takeConjureAttachmentRefs(closure_0, "chat");
                  let id;
                  if (id != null) {
                    id = id.id;
                  }
                  if (c2 != null) {
                    let tmp18;
                    const tmp17 = running;
                    if (result.length > 0) {
                      tmp18 = result;
                    }
                    tmp16(tmp17, tmp18, id);
                  }
                  if (null != id) {
                    if (closure_1_4 != null) {
                      closure_1_4();
                    }
                  }
                  closure_1_64();
                } else {
                  c1 = 1;
                  c2 = 1;
                  const obj5 = { value: tmp27(conjureTypedMentions, closure_1_33.map((file) => file.file)), done: false };
                  return obj5;
                }
              }
            } else if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              obj = { value, done: true };
              return obj;
            } else if (value) {
              closure_1_34([]);
              closure_1_64();
            }
            c2 = 3;
            return { value: "Icon", done: null };
          } catch (tmp23) {
            c2 = 3;
            throw tmp23;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_63;
    if (tmp) {
      const tmp3 = onSend;
      const resolveConjureTypedMentions = projectId(onSend[32]).resolveConjureTypedMentions;
      const tmp4 = projectId(onSend[32]);
      obj = projectId(onSend[19]);
      const conjureTypedMentions = resolveConjureTypedMentions(obj.encodeConjurePills(str, closure_23.current), closure_52);
      result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          const tmp2Result = projectId(tmp3[18]);
          result = tmp2Result.withConjureAgentHiddenPrefix(conjureTypedMentions);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        const tmp2Result2 = projectId(tmp3[18]);
        if (!tmp2Result2.isConjureAgentHiddenMessage(result)) {
          tmp13(() => {
            commitSend();
          });
        }
      }
      commitSend();
    }
  }, items31);
  const items32 = [onImportHeldFile];
  const items33 = [projectId];
  const items34 = [projectId];
  const tmp7Result17 = tmp7(tmp8[36]);
  const stateFromStores1 = tmp7Result17.useStateFromStores(items32, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items33);
  const callback17 = obj3.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items34);
  const tmp7Result18 = tmp7(tmp8[14]);
  token = tmp7Result18.useToken(tmp56(tmp8[9]).colors.ICON_OVERLAY_LIGHT);
  const items35 = [flag4, tmp82, running, canSend && tmp82 && everyResult];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!flag4) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_62) {
        const tmp2 = running;
        if (tmp2) {
          str2 = "stop";
        }
        str3 = str2;
      }
      str = str3;
    }
    const items = [];
    const obj = { key: str, sendable };
    items[0] = obj;
    return items;
  }, items35);
  const items36 = [tmp69, token, onInterrupt, callback16];
  callback18 = obj3.useCallback((key) => {
    let intl;
    let intl2;
    let items;
    let obj3;
    let tmp14;
    if ("sending" === key.key) {
      const obj2 = { style: items, accessibilityState: { busy: true }, children: authStore2(metroRequire, obj3) };
      items = [, ];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_54);
      obj3 = { size: "small", color: token };
      tmp14 = authStore2(metroImportAll, obj2);
    } else if ("stop" === key.key) {
      const obj = { style: closure_54.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl.string(_modDef4499.wiguT0) };
      const tmp4 = ChatInputActionButtonDefault;
      intl = intl16.intl;
      tmp14 = authStore2(tmp4, obj);
    } else {
      ({ trailingButton: obj4.style, sendButtonActive: obj4.activeStyle, sendIconActive: obj4.activeIconStyle } = closure_54);
      const obj7 = { active: true, style: null, activeStyle: null, activeIconStyle: null, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl2.string(intl16.t.geKm7t), onPress: callback16, disabled: !key.sendable };
      const tmp24 = ChatInputActionButtonDefault;
      intl2 = intl16.intl;
      tmp14 = authStore2(tmp24, obj7);
    }
    return tmp14;
  }, items36);
  const items37 = [callback18];
  const items38 = [onFocusChange];
  const callback19 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback18(arg1) };
    const tmp = ChatInputActionButtonTransitionItemDefault;
    return authStore2(tmp, obj, arg0);
  }, items37);
  const items39 = [onFocusChange];
  const callback20 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items38);
  let tmp96 = null != tmp34;
  const callback21 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items39);
  if (!tmp96) {
    tmp96 = memo.length > 0;
  }
  if (!tmp96) {
    tmp96 = memo2.length > 0;
  }
  let obj5 = {
    items: memo4,
    align: "above",
    enabled: tmp3,
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      let tmp4;
      let tmp5;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, style: closure_54.actionButton, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !closure_19, accessibilityLabel: intl.string(_modDef4499.hFS71Z), accessibilityActions: tmp4, onAccessibilityAction: tmp5 };
      const tmp2 = ChatInputActionButtonDefault;
      intl = intl16.intl;
      tmp4 = undefined;
      const tmp = authStore2;
      if (closure_19) {
        tmp4 = accessibilityActions;
      }
      tmp5 = undefined;
      if (closure_19) {
        tmp5 = onAccessibilityAction;
      }
      return tmp(tmp2, obj);
    }
  };
  let obj6 = { style: items40, onPress: callback2, disabled: tmp100, accessible: false, children: onSendFiles(flag, obj7) };
  items40 = [tmp69.input, { height: bound }];
  tmp100 = tmp46;
  const tmp98 = onSendFiles(tmp7(tmp8[50]).ContextMenu, obj5);
  if ("idle" === conjureDictation.phase) {
    tmp100 = minResult >= bound;
  }
  obj7 = { style: { height: minResult }, children: onSendFiles(tmp56Result5, obj8) };
  obj8 = { ref: ref1, editable: tmp103, shouldShowCursor: !flag4, maxHeight: 120, verticalInset: onFocusChange, placeholder, accessibilityLabel: intl2.string(running(tmp8[13]).ldNl9x), onBeginFocus: callback20, onEndBlur: callback21, onChangeContentSize: callback5, onSelectionOrTextChange: callback6, onPasteImage: callback11 };
  tmp103 = canSend;
  tmp56Result5 = running(tmp8[52]);
  if (canSend) {
    tmp103 = !tmp46;
  }
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp7(tmp8[12]).intl;
    const string = intl.string;
    const tmp56Result6 = running(tmp8[13]);
    if (aiPaused) {
      zZ9NgM = tmp56Result6.Z0hyNL;
    } else if (canSend) {
      let prop;
      if (conjureAgentHiddenMode) {
        prop = tmp56Result6["0/ll2Z"];
      } else {
        prop = running ? tmp56Result6["0BJa/0"] : tmp56Result6.TEeU7z;
      }
      zZ9NgM = prop;
    } else {
      zZ9NgM = tmp56Result6.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp7(tmp8[12]).intl;
  let tmp97Result12 = null;
  const tmp97Result = onSendFiles(onDraftHasTextChange, obj6);
  if (conjureDictation.enabled) {
    tmp97Result12 = null;
    if (!tmp2) {
      const obj9 = { ref: ref2, style: tmp69.actionButton, IconComponent: tmp7(tmp8[53]).MicrophoneIcon, onPress: conjureDictation.start, disabled: !tmp3, accessibilityLabel: intl3.string(running(tmp8[13]).tnTX4N) };
      const tmp56Result7 = running(tmp8[46]);
      intl3 = tmp7(tmp8[12]).intl;
      tmp97Result12 = tmp97(tmp56Result7, obj9);
    }
  }
  let tmp97Result13 = null;
  if (undefined === stackedAccessory) {
    tmp97Result13 = null;
    if (stateFromStores1) {
      const obj10 = { style: tmp69.actionButton, IconComponent: tmp7(tmp8[54]).FiltersHorizontalIcon, onPress: callback17, disabled: !canSend, accessibilityLabel: intl4.string(running(tmp8[13])["3E7Yc0"]) };
      const tmp56Result8 = running(tmp8[46]);
      intl4 = tmp7(tmp8[12]).intl;
      tmp97Result13 = tmp97(tmp56Result8, obj10);
    }
  }
  const obj11 = { style: tmp69.trailingSlot, children: callback18Result };
  if (stateFromStores) {
    callback18Result = callback18(memo5[0]);
  } else {
    const obj12 = { items: memo5, renderItem: callback19, getItemKey };
    callback18Result = tmp97(tmp7(tmp8[55]).TransitionGroup, obj12);
  }
  let role;
  const tmp97Result14 = onSendFiles(flag, obj11);
  const useMessageAuthorUser = tmp7(tmp8[56]).useMessageAuthorUser;
  tmp7(tmp8[56]);
  if (replyingTo != null) {
    role = replyingTo.role;
  }
  let userId;
  if ("user" === role) {
    userId = replyingTo.userId;
  }
  const messageAuthorUser = useMessageAuthorUser(userId);
  const tmp7Result20 = tmp7(tmp8[57]);
  let name = tmp7Result20.useName(messageAuthorUser);
  let role1;
  if (replyingTo != null) {
    role1 = replyingTo.role;
  }
  if ("assistant" === role1) {
    const intl6 = tmp7(tmp8[12]).intl;
    stringResult = intl6.string(tmp56(tmp8[13]).uk6jhJ);
  } else {
    stringResult = name;
    if (name == null) {
      const intl5 = tmp7(tmp8[12]).intl;
      stringResult = intl5.string(tmp7(tmp8[12]).t.KD6OJJ);
    }
  }
  c68 = stringResult;
  const items41 = [replyingTo];
  const memo6 = obj3.useMemo(() => {
    result = null;
    if (null != replyingTo) {
      const obj = ConjureDesignFeedback;
      result = obj.parseConjureDesignRemark(tmp.content);
    }
    return result;
  }, items41);
  let str3 = "";
  if (null != replyingTo) {
    let body;
    if (memo6 != null) {
      body = memo6.body;
    }
    if (body == null) {
      body = replyingTo.content;
    }
    const str5 = body.replace(/\s+/g, " ");
    str3 = str5.trim();
  }
  let str6 = "";
  if (null != replyingTo) {
    let str7;
    if ("" !== str3) {
      const tmp7Result21 = tmp7(tmp8[32]);
      str7 = tmp7Result21.withConjureMentionNames(str3);
    } else {
      str7 = replyingTo.previewFallback;
      if (str7 == null) {
        str7 = "";
      }
    }
    str6 = str7;
  }
  first3 = null;
  if (!flag4) {
    first3 = null;
    if (tmp2) {
      first3 = null;
      if (null != onImportHeldFile) {
        first3 = null;
        if (1 === first1.length) {
          first3 = null;
          const tmp7Result22 = tmp7(tmp8[59]);
          if (tmp7Result22.isConjureArchiveFileName(first1[0].file.name)) {
            if (null == first1[0].file.size) {
              first3 = first1[0];
            } else {
              first3 = null;
            }
          }
        }
      }
    }
  }
  localId = undefined;
  if (first3 != null) {
    localId = first3.localId;
  }
  if (localId == null) {
    localId = null;
  }
  const items42 = [localId];
  const effect10 = obj3.useEffect(() => {
    if (null != localId) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl16.intl;
      announce(intl.string(_modDef4499["9+Mpie"]), "polite");
    }
  }, items42);
  const items43 = [onImportHeldFile, callback9, first3];
  closure_71 = obj3.useCallback(tmp73(function*(arg0, value) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      let c2;
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            let closure_0 = tmp2;
            localId = undefined;
            if (null != first3) {
              if (null != onImportHeldFile) {
                localId = tmp11.localId;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj4 = { value: tmp12(first3.file), done: false };
                return obj4;
              }
            }
          }
        } else if (1 === tmp5) {
          c2 = 0;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value) {
            closure_129_56(localId);
          }
          c2 = 0;
        }
        c4 = 3;
        return { value: "Icon", done: null };
      } catch (tmp13) {
        if (0 === c2) {
          c4 = 3;
          throw tmp13;
        } else {
          c3 = 1;
        }
      }
    }
  }), items43);
  const items44 = [tmp69.container, ];
  const obj13 = { style: items44, children: items45 };
  const tmp128 = undefined !== stackedAccessory && !tmp96 && tmp69.containerFlushTop;
  items44[1] = tmp128;
  items45 = [onSendFiles(running(tmp8[61]), { projectId, suggestions: memo2, onSelect: callback7 }), , , , , ];
  let tmp97Result15 = null;
  if (null != tmp34) {
    const obj14 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp34 };
    tmp97Result15 = tmp97(tmp7(tmp8[62]).Text, obj14);
  }
  items45[1] = tmp97Result15;
  items45[2] = memo.map((errorText) => {
    let intl;
    let obj3;
    let tmp = null;
    if (null != errorText.errorText) {
      const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: intl.formatToPlainString(running(onSend[13]).U2WbGx, obj3) };
      const Text = projectId(onSend[62]).Text;
      intl = projectId(onSend[12]).intl;
      obj3 = { name: null, error: null };
      ({ name: obj2.name, errorText: obj2.error } = errorText);
      tmp = onSendFiles(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp97Result16 = null;
  if (memo.length > 0) {
    const obj15 = {
      visible: true,
      style: tmp69.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onOpen, onRemove: callback9 };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp7(tmp8[15]).ImageCarouselRow;
    tmp97Result16 = tmp97(ImageCarouselRow, obj15);
  }
  items45[3] = tmp97Result16;
  let tmp127Result = null;
  if (null != first3) {
    const obj16 = { style: tmp69.archiveHint, children: items46 };
    const obj17 = { variant: "body-sm/medium", color: "text-default", style: tmp69.archiveHintText, children: intl7.string(running(tmp8[13])["9+Mpie"]) };
    let Text = tmp7(tmp8[62]).Text;
    intl7 = tmp7(tmp8[12]).intl;
    items46 = [onSendFiles(Text, obj17), ];
    const obj18 = {
      size: "sm",
      variant: "secondary",
      text: intl8.string(running(tmp8[13])["p/k5i7"]),
      onPress() {
          closure_71();
        }
    };
    const Button = tmp7(tmp8[63]).Button;
    intl8 = tmp7(tmp8[12]).intl;
    items46[1] = onSendFiles(Button, obj18);
    tmp127Result = tmp127(tmp101, obj16);
  }
  items45[4] = tmp127Result;
  let boxShadow;
  if (undefined !== stackedAccessory) {
    boxShadow = tmp69.boxShadow;
  }
  const items47 = [tmp69.box, , ];
  const obj19 = { style: boxShadow, children: initialPrompt(flag, obj20) };
  if (boxFocused) {
    boxFocused = tmp69.boxFocused;
  }
  items47[1] = boxFocused;
  obj20 = { style: items47, children: items48 };
  const tmp133 = flag4 && tmp69.boxSending;
  items47[2] = tmp133;
  let tmp97Result17 = null;
  if (queued.length > 0) {
    const obj21 = { projectId, queued };
    tmp97Result17 = tmp97(tmp56(tmp8[64]), obj21);
  }
  items48 = [tmp97Result17, , , ];
  let tmp127Result3 = null;
  if (null != replyingTo) {
    tmp127Result3 = null;
    if (null != onCancelReply) {
      const obj22 = { style: tmp69.replyBar, children: items50 };
      const obj23 = { style: tmp69.replyTarget, onPress: onJumpToReplying, accessibilityRole: "button", accessibilityLabel: intl9.formatToPlainString(tmp7(tmp8[12]).t.EpJL4E, obj24), children: items49 };
      intl9 = tmp7(tmp8[12]).intl;
      obj24 = { username: stringResult };
      const obj25 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: intl10.format(tmp7(tmp8[12]).t["8E4GxS"], obj26) };
      const Text2 = tmp7(tmp8[62]).Text;
      intl10 = tmp7(tmp8[12]).intl;
      obj26 = {
        userHook(arg0, arg1) {
              str = "text-default";
              const Text = Text_Text.Text;
              const tmp = authStore2;
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              const obj = { variant: "body-sm/semibold", color: str, children };
              return tmp(Text, obj, arg1);
            }
      };
      items49 = [onSendFiles(Text2, obj25), ];
      let tmp97Result18 = null;
      if ("" !== str6) {
        let _HermesInternal = HermesInternal;
        const obj27 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp69.replyPreview, children: "\u00B7 " + str6 };
        const Text3 = tmp7(tmp8[62]).Text;
        tmp97Result18 = tmp97(Text3, obj27);
      }
      items49[1] = tmp97Result18;
      items50 = [initialPrompt(onDraftHasTextChange, obj23), ];
      const obj28 = { hitSlop: 8, onPress: onCancelReply, accessibilityRole: "button", accessibilityLabel: intl11.string(tmp7(tmp8[12]).t.jSnJGT), children: onSendFiles(CircleXIcon, obj29) };
      intl11 = tmp7(tmp8[12]).intl;
      obj29 = { size: "xs", color: running(tmp8[9]).colors.ICON_MUTED };
      CircleXIcon = tmp7(tmp8[65]).CircleXIcon;
      items50[1] = onSendFiles(onDraftHasTextChange, obj28);
      tmp127Result3 = tmp127(tmp101, obj22);
    }
  }
  items48[1] = tmp127Result3;
  let tmp97Result19 = null;
  if (!tmp2) {
    const obj30 = { projectId, disabled: !canSend };
    tmp97Result19 = tmp97(tmp56(tmp8[66]), obj30);
  }
  items48[2] = tmp97Result19;
  let tmp97Result20 = null;
  const obj31 = { style: tmp69.boxContents, children: items52 };
  const obj32 = { style: tmp69.inputRow, children: items51 };
  if (conjureAgentHiddenMode) {
    const obj33 = { style: tmp69.prefixPill, hitSlop: 4, onPress: callback17, accessibilityRole: "button", accessibilityLabel: intl12.string(running(tmp8[13])["Qcs+fU"]), testID: "conjure-collaborator-chat-pill", children: onSendFiles(Text4, obj34) };
    intl12 = tmp7(tmp8[12]).intl;
    obj34 = { variant: "body-sm/semibold", color: "text-brand", children: tmp7(tmp8[18]).CONJURE_AGENT_HIDDEN_PREFIX };
    Text4 = tmp7(tmp8[62]).Text;
    tmp97Result20 = tmp97(tmp99, obj33);
  }
  items51 = [tmp97Result20, tmp97Result, ];
  let tmp97Result21 = null;
  if (flag3) {
    tmp97Result21 = null;
    if ("" !== str) {
      tmp97Result21 = null;
      if (!flag4) {
        const obj35 = { style: tmp69.clearPromptButton, hitSlop: 12, onPress: callback15, accessibilityRole: "button", accessibilityLabel: intl13.string(running(tmp8[13]).Q75DyS), children: onSendFiles(CircleXIcon2, obj36) };
        intl13 = tmp7(tmp8[12]).intl;
        obj36 = { size: "xs", color: running(tmp8[9]).colors.ICON_MUTED };
        CircleXIcon2 = tmp7(tmp8[65]).CircleXIcon;
        tmp97Result21 = tmp97(tmp99, obj35);
      }
    }
  }
  items51[2] = tmp97Result21;
  items52 = [initialPrompt(flag, obj32), ];
  const obj37 = { style: tmp69.actionsRow, children: items55 };
  if (flag4) {
    let tmp97Result22;
    const obj38 = { style: tmp69.sendingStatus, accessibilityLiveRegion: "polite", children: items53 };
    items53 = [onSendFiles(tmp7(tmp8[67]).AILoader, { size: 10, color: "text-subtle" }), ];
    if (stateFromStores) {
      const obj39 = { variant: "body-xs/medium", color: "text-subtle", children: intl15.string(running(tmp8[13]).L9EDub) };
      const Text5 = tmp7(tmp8[62]).Text;
      intl15 = tmp7(tmp8[12]).intl;
      tmp97Result22 = tmp97(Text5, obj39);
    } else {
      const obj40 = { text: intl14.string(running(tmp8[13]).L9EDub), variant: "body-xs/medium", color: "text-subtle", duration: tmp7(tmp8[69]).INDICATOR_PASS_MS };
      const AIShimmer = tmp7(tmp8[68]).AIShimmer;
      intl14 = tmp7(tmp8[12]).intl;
      tmp97Result22 = tmp97(AIShimmer, obj40);
    }
    items53[1] = tmp97Result22;
    tmp127Result4 = tmp127(tmp101, obj38);
  } else if ("idle" !== conjureDictation.phase) {
    const obj41 = { dictation: conjureDictation };
    tmp127Result4 = tmp97(tmp56(tmp8[70]), obj41);
  } else {
    const obj42 = { children: items54 };
    items54 = [tmp98, , , ];
    const obj43 = { style: tmp69.actionsAccessory, children: stackedAccessory };
    items54[1] = onSendFiles(flag, obj43);
    items54[2] = tmp97Result12;
    items54[3] = tmp97Result13;
    tmp127Result4 = tmp127(flag4, obj42);
  }
  items55 = [tmp127Result4, ];
  let tmp143 = null;
  if ("idle" === conjureDictation.phase) {
    tmp143 = tmp97Result14;
  }
  items55[1] = tmp143;
  items52[1] = initialPrompt(flag, obj37);
  items48[3] = initialPrompt(flag, obj31);
  items45[5] = onSendFiles(flag, obj19);
  return initialPrompt(flag, obj13);
};
