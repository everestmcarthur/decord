// Module ID: 20221
// Function ID: 20222
// Name: openStageAudienceSheet
// Dependencies: [6076, 5670, 14420, 2125, 2]
// Exports: default

// Module 20221 (openStageAudienceSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6076 */;
import size from "module_2" /* 2 */;

const STAGE_AUDIENCE_SHEET_KEY = StageChannelsConstants.STAGE_AUDIENCE_SHEET_KEY;
const result = size.fileFinishedImporting("modules/stage_channels/native/openStageAudienceSheet.tsx");

export default function openStageAudienceSheet(channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId };
  obj.openLazy(asyncRequire(14420, dependencyMap.paths), STAGE_AUDIENCE_SHEET_KEY, obj2);
};
