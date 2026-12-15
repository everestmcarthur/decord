// Module ID: 19427
// Function ID: 19428
// Name: conjureTips
// Dependencies: [19428, 19435, 19436, 2]

// Module 19427 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19428 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19435 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19436 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
