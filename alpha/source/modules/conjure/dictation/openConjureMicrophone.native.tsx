// Module ID: 11494
// Function ID: 11495
// Name: openConjureMicrophone
// Dependencies: [17, 2140, 5603, 504, 2]
// Exports: openConjureMicrophone, useCanOpenConjureMicrophone

// Module 11494 (openConjureMicrophone)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import Constants from "Constants" /* 5603 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

const AppState = react_native.AppState;
const Features = Constants.Features;
let result = size.fileFinishedImporting("modules/conjure/dictation/openConjureMicrophone.native.tsx");

export function useCanOpenConjureMicrophone() {
  let constants;
  const items = [MediaEngineStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => MediaEngineStore.supports(constants.MICROPHONE_STREAM));
}
export const openConjureMicrophone = (arg0, arg1) => {
  let closure_0 = arg1;
  const mediaEngine = MediaEngineStore.getMediaEngine();
  let closure_2 = AppState.addEventListener("change", (event) => {
    if ("background" === event) {
      closure_0();
    }
  });
  const result = mediaEngine.startMicrophoneStream(arg0);
  return Promise.resolve(() => {
    closure_2.remove();
    return mediaEngine.stopMicrophoneStream();
  });
};
