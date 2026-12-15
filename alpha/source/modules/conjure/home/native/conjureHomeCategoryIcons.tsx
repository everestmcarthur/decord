// Module ID: 19604
// Function ID: 19605
// Name: conjureHomeCategoryIcons
// Dependencies: [7990, 6895, 19605, 9661, 10966, 12213, 2]

// Module 19604 (conjureHomeCategoryIcons)
import AppsIcon from "AppsIcon" /* 6895 */;
import GameControllerIcon from "GameControllerIcon" /* 7990 */;
import ScreenIcon from "ScreenIcon" /* 9661 */;
import ShieldIcon from "ShieldIcon" /* 10966 */;
import RobotIcon from "RobotIcon" /* 12213 */;
import WidgetsIcon from "WidgetsIcon" /* 19605 */;
import size from "module_2" /* 2 */;

const obj = { games: GameControllerIcon.GameControllerIcon, apps: AppsIcon.AppsIcon, profile_widget: WidgetsIcon.WidgetsIcon, overlay_widget: ScreenIcon.ScreenIcon, automod: ShieldIcon.ShieldIcon, chat_bot: RobotIcon.RobotIcon };
const result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeCategoryIcons.tsx");

export default obj;
