// Module ID: 19277
// Function ID: 19278
// Name: conjureTips
// Dependencies: [19278, 19285, 19286, 2]

// Module 19277 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19278 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19285 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19286 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
