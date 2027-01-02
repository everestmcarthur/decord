// Module ID: 17488
// Function ID: 17489
// Name: FamilyCenterSettingsNotice
// Dependencies: [19, 8185, 21, 8516, 17351, 2935, 10503, 8567, 6116, 1114, 2]
// Exports: default

// Module 17488 (FamilyCenterSettingsNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef2935 from "module_2935" /* 2935 */;
import Constants from "Constants" /* 8185 */;
import LayerActionCreators from "LayerActionCreators" /* 8567 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10503 */;
import SafetySettingsNoticeDefault from "SafetySettingsNotice" /* 17351 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const SafetySettingsNoticeType = Constants.SafetySettingsNoticeType;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/family_center/native/FamilyCenterSettingsNotice.tsx");

export default function FamilyCenterSettingsParentalControlsNotice() {
  let activeLinkUserIds;
  let obj = activeLinkUserIds(8516);
  activeLinkUserIds = obj.useActiveLinkUserIds();
  let tmp = SafetySettingsNoticeDefault;
  return <tmp label={_modDef2935.i284fU} noticeType={SafetySettingsNoticeType.CONTENT_AND_SOCIAL_PARENTAL_CONTROLS_NOTICE} labelHook={function handleMessageParentClick() {
    let length;
    const tmp = openLinkedUsersChannelDefault;
    tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
      const presentFailedToast = activeLinkUserIds(dependencyMap[8]).presentFailedToast;
      activeLinkUserIds(dependencyMap[8]);
      const intl = activeLinkUserIds(dependencyMap[9]).intl;
      const obj = { count: length.length };
      return presentFailedToast(intl.formatToPlainString(_modDef2935.D1BwNC, obj));
    });
  }} count={activeLinkUserIds.length} />;
};
