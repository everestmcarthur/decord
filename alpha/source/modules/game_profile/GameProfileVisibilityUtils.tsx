// Module ID: 9659
// Function ID: 9660
// Name: GameProfileVisibilityUtils
// Dependencies: [9476, 6900, 2]
// Exports: isGameDisplayable

// Module 9659 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6900 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9476 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_profile/GameProfileVisibilityUtils.tsx");

export function isGameDisplayable(item, nsfwAllowed) {
  let gameIsAcceptableResult = null != item;
  if (gameIsAcceptableResult) {
    const obj = useShouldOpenGameProfileModal;
    gameIsAcceptableResult = obj.gameIsAcceptable(item);
  }
  if (gameIsAcceptableResult) {
    const obj2 = useGameProfileObscured;
    gameIsAcceptableResult = !obj2.isGameProfileObscured(item, nsfwAllowed);
  }
  return gameIsAcceptableResult;
}
