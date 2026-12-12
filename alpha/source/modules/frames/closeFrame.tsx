// Module ID: 13857
// Function ID: 13858
// Name: closeFrame
// Dependencies: [5434, 13858, 5436, 13859, 7849, 2]
// Exports: default

// Module 13857 (closeFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5436 */;
import leaveFrame from "leaveFrame" /* 7849 */;
import closeFramePopoutDefault from "closeFramePopout" /* 13858 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 13859 */;
import FramesStore from "FramesStore" /* 5434 */;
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
