// Module ID: 7848
// Function ID: 7849
// Name: frameRunsInBackground
// Dependencies: [5435, 2]
// Exports: default

// Module 7848 (frameRunsInBackground)
import FramesConstants from "FramesConstants" /* 5435 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/frameRunsInBackground.tsx");

export default function frameRunsInBackground(data, allowConjureRunInBackground) {
  allowConjureRunInBackground = isLaunched(data) && data.data.runsInBackground && allowConjureRunInBackground.allowConjureRunInBackground;
  return allowConjureRunInBackground;
};
