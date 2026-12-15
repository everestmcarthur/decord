// Module ID: 13945
// Function ID: 13946
// Name: closeFrame
// Dependencies: [5497, 13946, 5499, 13947, 7915, 2]
// Exports: default

// Module 13945 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5499 */;
import leaveFrame from "leaveFrame" /* 7915 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13946 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13947 */;
import FramesStore from "FramesStore" /* 5497 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/closeFrame.tsx");

export default function closeFrame(frameId) {
  const frame = FramesStore.getFrame(frameId);
  if (null != frame) {
    closeFramePopoutDefault(frame.id);
    if (frame.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
      const tmp7Result = leaveFrame;
      tmp7Result.leaveFrame(frame.id);
    } else {
      const tmp7Result2 = VoiceChannelAppActionCreators;
      tmp7Result2.closeVoiceChannelApp(frame.surface.channelId);
    }
  }
};
