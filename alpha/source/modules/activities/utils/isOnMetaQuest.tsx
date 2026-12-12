// Module ID: 15807
// Function ID: 15808
// Name: isOnMetaQuest
// Dependencies: [7935, 2]
// Exports: default

// Module 15807 (isOnMetaQuest)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 7935 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnMetaQuest.tsx");

export default function isOnMetaQuest(platform) {
  platform = undefined;
  if (platform != null) {
    platform = platform.platform;
  }
  return platform === ActivityGamePlatforms.ActivityGamePlatforms.META_QUEST;
};
