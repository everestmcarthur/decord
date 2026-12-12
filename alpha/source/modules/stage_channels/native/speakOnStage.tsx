// Module ID: 11637
// Function ID: 11638
// Name: speakOnStage
// Dependencies: [6082, 8038, 5897, 8008, 2]
// Exports: default

// Module 11637 (speakOnStage)
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5897 */;
import useStageSpeakingForCurrentUser from "useStageSpeakingForCurrentUser" /* 6082 */;
import StageChannelActionCreators from "StageChannelActionCreators" /* 8008 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8038 */;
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
