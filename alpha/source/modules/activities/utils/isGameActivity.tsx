// Module ID: 10841
// Function ID: 10842
// Name: isGameActivity
// Dependencies: [5788, 2]
// Exports: default

// Module 10841 (isGameActivity)
import ActivityTypes from "ActivityTypes" /* 5788 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isGameActivity.tsx");

export default function isGameActivity(type) {
  const tmp = null != type && type.type === ActivityTypes.ActivityTypes.PLAYING;
  return tmp;
};
