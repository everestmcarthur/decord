// Module ID: 21017
// Function ID: 21018
// Name: AVErrorStreamSoundshareFailed
// Dependencies: [5821, 5935, 1071, 5647, 21009, 5822, 2]

// Module 21017 (AVErrorStreamSoundshareFailed)
import Constants from "Constants" /* 1071 */;
import AVError from "AVError" /* 5647 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5822 */;
import AVErrorContext from "AVErrorContext" /* 21009 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5821 */;
import HookErrorStore from "HookErrorStore" /* 5935 */;
import size from "module_2" /* 2 */;

const MediaEngineHookTypes = Constants.MediaEngineHookTypes;
let obj = {
  getActiveErrors() {
    const currentUserActiveStream = ApplicationStreamingStore.getCurrentUserActiveStream();
    let tmp2;
    if (null != currentUserActiveStream) {
      if (null != HookErrorStore.getHookError(MediaEngineHookTypes.SOUND)) {
        const obj = { type: AVError.AVError.STREAM_SOUNDSHARE_FAILED };
        const getStreamErrorContext = AVErrorContext.getStreamErrorContext;
        AVErrorContext;
        const obj2 = StreamKeyUtils;
        const merged = Object.assign(getStreamErrorContext(obj2.encodeStreamKey(currentUserActiveStream)));
        const items = [obj];
        tmp2 = items;
      }
    }
    return tmp2;
  },
  makeErrorContextKey(streamKey) {
    return "" + streamKey.streamKey + ":" + streamKey.mediaSessionId;
  }
};
const result = size.fileFinishedImporting("modules/errors/av_errors/definitions/AVErrorStreamSoundshareFailed.tsx");

export const AVErrorStreamSoundshareFailedDefinition = obj;
