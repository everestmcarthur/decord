// Module ID: 10712
// Function ID: 10713
// Name: isGameActivity
// Dependencies: [5688, 2]
// Exports: default

// Module 10712 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5688 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
