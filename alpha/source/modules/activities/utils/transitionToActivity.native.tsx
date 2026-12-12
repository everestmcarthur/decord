// Module ID: 9923
// Function ID: 9924
// Name: transitionToActivity
// Dependencies: [9924, 5092, 5437, 9925, 5165, 5415, 9930, 11827, 12291, 5804, 9934, 5670, 9969, 2]
// Exports: default

// Module 9923 (transitionToActivity)
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5165 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5437 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5804 */;
import ChannelCallStore from "ChannelCallStore" /* 9924 */;
import ChannelCallConstants from "ChannelCallConstants" /* 9925 */;
import ChannelCallModalDefault from "ChannelCallModal" /* 9930 */;
import ChannelRTCParticipants from "ChannelRTCParticipants" /* 9934 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 9969 */;
import isVoiceEmbeddedActivityDefault from "isVoiceEmbeddedActivity" /* 11827 */;
import openChannelCallModalForChannelIdDefault from "openChannelCallModalForChannelId" /* 12291 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5092 */;
import size from "module_2" /* 2 */;

const setVoiceChatDrawerState = ChannelCallStore.setVoiceChatDrawerState;
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const VoiceChatDrawerState = ChannelCallConstants.VoiceChatDrawerState;
let result = size.fileFinishedImporting("modules/activities/utils/transitionToActivity.native.tsx");

export default function transitionToActivity(arg0, _location) {
  const obj = embeddedActivityLocationUtils;
  const embeddedActivityLocationChannelId = obj.getEmbeddedActivityLocationChannelId(_location);
  if (null != embeddedActivityLocationChannelId) {
    const tmpResult = NavigationRouteUtils;
    const isModalOpenResult = tmpResult.isModalOpen(ChannelCallModalDefault);
    const tmp4 = !isModalOpenResult && isVoiceEmbeddedActivityDefault(embeddedActivityLocationChannelId);
    if (tmp4) {
      openChannelCallModalForChannelIdDefault(embeddedActivityLocationChannelId);
    }
    const selfEmbeddedActivityForLocation = EmbeddedActivitiesStore.getSelfEmbeddedActivityForLocation(_location);
    if (null != selfEmbeddedActivityForLocation) {
      if (isVoiceEmbeddedActivityDefault(embeddedActivityLocationChannelId)) {
        const selectParticipant = ChannelRTCActionCreatorsDefault.selectParticipant;
        ChannelRTCActionCreatorsDefault;
        const obj2 = { applicationId: null, instanceId: null };
        ({ applicationId: obj4.applicationId, compositeInstanceId: obj4.instanceId } = selfEmbeddedActivityForLocation);
        const tmpResult3 = ChannelRTCParticipants;
        const participant = selectParticipant(embeddedActivityLocationChannelId, tmpResult3.getEmbeddedActivityParticipantId(obj2));
        const tmp16Result2 = ActionSheetActionCreatorsDefault;
        tmp16Result2.hideActionSheet();
        setVoiceChatDrawerState(embeddedActivityLocationChannelId, VoiceChatDrawerState.CLOSED);
      } else {
        const tmpResult4 = EmbeddedActivitiesActionCreators;
        const result = tmpResult4.updateActivityPanelMode(ActivityPanelModes.PANEL);
      }
    }
  }
};
