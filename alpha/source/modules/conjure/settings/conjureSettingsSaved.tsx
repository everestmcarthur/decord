// Module ID: 19220
// Function ID: 19221
// Name: conjureSettingsSaved
// Dependencies: [7871, 7928, 1113, 4443, 15279, 2]
// Exports: settleProjectSettingsSave

// Module 19220 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7928 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15279 */;
import ConjureChatStore from "ConjureChatStore" /* 7871 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingsSaved.tsx");

export function settleProjectSettingsSave(arg0, incomplete) {
  let notifyAgent;
  let rebuildRequired;
  let flag = incomplete.incomplete;
  ({ rebuildRequired, notifyAgent } = incomplete);
  if (flag === undefined) {
    flag = false;
  }
  if (!notifyAgent) {
    if (!ConjureChatStore.hasPendingSettingsRequest(arg0)) {
      if (rebuildRequired) {
        const obj = conjureSettingsConnection;
        const projectRebuild = obj.requestProjectRebuild(arg0);
      }
    }
  }
  if (!flag) {
    const intl = intl2.intl;
    sendUserMessage(arg0, intl.string(_modDef4443["08bsJL"]));
  }
}
