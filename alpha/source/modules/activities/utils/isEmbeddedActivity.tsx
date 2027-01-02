// Module ID: 9572
// Function ID: 9573
// Name: isEmbeddedActivity
// Dependencies: [1071, 9573, 2]
// Exports: default

// Module 9572 (isEmbeddedActivity)
import Constants from "Constants" /* 1071 */;
import hasFlagDefault from "hasFlag" /* 9573 */;
import size from "module_2" /* 2 */;

const ActivityFlags = Constants.ActivityFlags;
const result = size.fileFinishedImporting("modules/activities/utils/isEmbeddedActivity.tsx");

export default function isEmbeddedActivity(arg0) {
  return hasFlagDefault(arg0, ActivityFlags.EMBEDDED);
};
