// Module ID: 11724
// Function ID: 11725
// Name: speakOnStage
// Dependencies: [6147, 8106, 5962, 8075, 2]
// Exports: default

// Module 11724 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5962 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6147 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8075 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8106 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/stage_channels/native/speakOnStage.tsx");

export default function speakOnStage(id) {
  const obj = useStageSpeakingForCurrentUser;
  if (obj.shouldAgeVerifyToSpeakForCurrentUser(id.id)) {
    const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.STAGE_CHANNEL_RAISE_HAND };
    const showAgeVerificationGetStartedModal = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal;
    AgeVerificationActionCreatorsDefault;
    const result = showAgeVerificationGetStartedModal(obj2);
  } else {
    const tmpResult = StageChannelActionCreators;
    const result1 = tmpResult.audienceAckRequestToSpeak(id, false);
  }
};
