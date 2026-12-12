// Module ID: 12233
// Function ID: 12234
// Name: handleMessagesTapGameMention
// Dependencies: [9407, 9412, 2]
// Exports: handleMessagesTapGameMention

// Module 12233 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9407 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9412 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
