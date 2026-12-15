// Module ID: 21151
// Function ID: 21152
// Name: isVoiceRecordingAllowedForUser
// Dependencies: [502, 2144, 15640, 2]
// Exports: isVoiceRecordingAllowedForUser

// Module 21151 (isVoiceRecordingAllowedForUser)
import isClipsEnabled from "isClipsEnabled" /* 15640 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ClipsStore from "ClipsStore" /* 2144 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/clips/isVoiceRecordingAllowedForUser.tsx");

export function isVoiceRecordingAllowedForUser(arg0) {
  let isClipsEnabledResult;
  if (arg0 === AuthenticationStore.getId()) {
    const obj = isClipsEnabled;
    isClipsEnabledResult = obj.isClipsEnabled();
  } else {
    isClipsEnabledResult = ClipsStore.isVoiceRecordingAllowedForUser(arg0);
  }
  return isClipsEnabledResult;
}
