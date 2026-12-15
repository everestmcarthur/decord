// Module ID: 16960
// Function ID: 16961
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8076, 21, 8412, 16824, 2881, 10372, 8463, 6016, 1113, 2]
// Exports: default

// Module 16960 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2881 from "module_2881" /* 2881 */;
import Constants from "Constants" /* 8076 */;
import LayerActionCreators from "LayerActionCreators" /* 8463 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10372 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 16824 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8412);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2881.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2881.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
