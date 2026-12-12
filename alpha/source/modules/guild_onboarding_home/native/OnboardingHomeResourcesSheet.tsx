// Module ID: 19023
// Function ID: 19024
// Name: OnboardingHomeResourcesSheet
// Dependencies: [19, 19021, 21, 5752, 575, 19022, 13258, 5670, 7708, 7710, 1416, 5957, 1113, 2]
// Exports: default

// Module 19023 (OnboardingHomeResourcesSheet)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import GuildOnboardingHomeActionCreators from "GuildOnboardingHomeActionCreators" /* 13258 */;
import OnboardingHomeConstants from "OnboardingHomeConstants" /* 19021 */;
import useResourceChannelsDefault from "useResourceChannels" /* 19022 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

let importDefault;

let closure_3 = OnboardingHomeConstants.ONBOARDING_HOME_RESOURCES_SHEET_KEY;
const jsx = Fragment.jsx;
let size = size_mod;
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/OnboardingHomeResourcesSheet.tsx");

export default function OnboardingHomeResourcesSheet(guildId) {
  let closure_1;
  guildId = guildId.guildId;
  let obj = guildId(5752);
  importDefault = obj.useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  const arr = useResourceChannelsDefault(guildId);
  const ActionSheet = guildId(7708).ActionSheet;
  let obj3 = {
    hasIcons: true,
    children: arr.map((label) => {
      let intl;
      let obj4;
      let obj5;
      let obj = height(dependencyMap[10]);
      const resourceChannelIconURL = obj.getResourceChannelIconURL(label);
      let tmp4Result;
      const ActionSheetRow = guildId(tmp2[9]).ActionSheetRow;
      const tmp = height;
      if (null != resourceChannelIconURL) {
        const obj3 = { accessible: false, accessibilityLabel: intl.formatToPlainString(guildId(dependencyMap[12]).t.j0PnmZ, obj4), style: size, source: obj5 };
        const tmpResult = tmp(dependencyMap[11]);
        intl = tmp5(tmp2[12]).intl;
        size = { width: height, height };
        obj4 = { name: label.title };
        obj5 = { uri: resourceChannelIconURL };
        tmp4Result = tmp4(tmpResult, obj3);
      }
      return <ActionSheetRow key={arg0.channelId} label={arg0.title} icon={tmp4Result} onPress={function onPress() {
        const channelId = label.channelId;
        const obj = GuildOnboardingHomeActionCreators;
        const homeResourceChannel = obj.selectHomeResourceChannel(guildId, channelId);
        const obj2 = ActionSheetActionCreatorsDefault;
        obj2.hideActionSheet(closure_3);
      }} arrow />;
    })
  };
  const Group = guildId(7710).ActionSheetRow.Group;
  return <ActionSheet>{null}</ActionSheet>;
};
