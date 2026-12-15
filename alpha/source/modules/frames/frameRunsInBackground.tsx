// Module ID: 7914
// Function ID: 7915
// Name: frameRunsInBackground
// Dependencies: [5498, 2]
// Exports: default

// Module 7914 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5498 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
