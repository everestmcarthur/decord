// Module ID: 16448
// Function ID: 16449
// Name: isOnMetaQuest
// Dependencies: [8111, 2]
// Exports: default

// Module 16448 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8111 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
