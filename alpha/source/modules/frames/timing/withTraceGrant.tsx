// Module ID: 7901
// Function ID: 7902
// Name: withTraceGrant
// Dependencies: [7902, 7903, 2]
// Exports: withTraceGrant

// Module 7901 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 7902 */;
import frameLaunchTracing from "frameLaunchTracing" /* 7903 */;
import size from "module_2" /* 2 */;

const TRACE_GRANT_PARAM = FrameTraceGrantConstants.TRACE_GRANT_PARAM;
let result = size.fileFinishedImporting("modules/frames/timing/withTraceGrant.tsx");

export function withTraceGrant(arg0) {
  const obj = frameLaunchTracing;
  const launchTraceGrant = obj.getLaunchTraceGrant();
  if (null == launchTraceGrant) {
    return arg0;
  } else {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const str = new URL(arg0);
      const searchParams = str.searchParams;
      const result = searchParams.set(TRACE_GRANT_PARAM, launchTraceGrant);
      return str.toString();
    } catch (err) {
      return arg0;
    }
  }
}
