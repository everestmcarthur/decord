// Module ID: 10640
// Function ID: 10641
// Name: isGameActivity
// Dependencies: [5623, 2]
// Exports: default

// Module 10640 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5623 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
