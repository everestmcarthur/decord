// Module ID: 19775
// Function ID: 19776
// Name: conjureTips
// Dependencies: [19776, 19781, 19782, 2]

// Module 19775 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19776 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19781 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19782 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
