// Module ID: 12942
// Function ID: 12943
// Name: handleMessagesTapGameMention
// Dependencies: [9606, 9611, 2]
// Exports: handleMessagesTapGameMention

// Module 12942 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9606 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9611 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
