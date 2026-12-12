// Module ID: 18499
// Function ID: 18500
// Name: preloadChannelAppFrame
// Dependencies: [5434, 18500, 7842, 7840, 7831, 2]
// Exports: preloadChannelAppFrame

// Module 18499 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7831 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7840 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7842 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18500 */;
import FramesStore from "FramesStore" /* 5434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/preloadChannelAppFrame.tsx");

export function preloadChannelAppFrame(id) {
  let applicationId;
  let frameId;
  let surface;
  const tmp2 = getChannelAppLaunchTargetDefault(id);
  if (null != tmp2) {
    ({ frameId, applicationId, surface } = tmp2);
    if (null != FramesStore.getFrame(frameId)) {
      const obj2 = FrameLaunchTimingManager;
      let frameLaunchTiming = obj2.getFrameLaunchTiming(frameId);
      if (null == frameLaunchTiming) {
        const tmp6Result = FrameLaunchTimingManager;
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7840).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
      }
      const finish = frameLaunchTiming.finish;
      const obj3 = { type: FrameLaunchTimingTypes.FrameLaunchCloseType.REUSED };
      finish(obj3);
    } else {
      const obj = frameLaunchSteps;
      obj.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.SIDEBAR_MOUSEDOWN, applicationId, surface);
    }
  }
}
