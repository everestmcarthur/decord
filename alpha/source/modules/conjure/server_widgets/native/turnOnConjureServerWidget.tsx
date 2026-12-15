// Module ID: 15986
// Function ID: 15987
// Name: turnOnConjureServerWidget
// Dependencies: [5736, 15982, 6018, 5735, 7963, 2125, 12485, 2]
// Exports: default

// Module 15986 (turnOnConjureServerWidget)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import toastUtils from "toastUtils" /* 6018 */;
import ApplicationUtils from "ApplicationUtils" /* 12485 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 15982 */;
import ActionSheetStore from "ActionSheetStore" /* 5736 */;
import size from "module_2" /* 2 */;

const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, onTurnedOn, arg2, fn) {
  let open;
  let sheetKey;
  let tmp7;
  function openConsentPrompt(clientId, onTurnedOn, arg2) {
    const obj = conjureServerWidgetConsent;
    const obj2 = { onTurnedOn, showToast: toastUtils.showToast };
    const conjureServerWidgetConsentRequest = obj.getConjureServerWidgetConsentRequest(clientId, obj2, arg2);
    if (null != conjureServerWidgetConsentRequest) {
      if (open.isOpen()) {
        const openLazy = ActionSheetActionCreatorsDefault.openLazy;
        const obj3 = { sheetKey, disableHapticOnOpen: true };
        const tmp7 = asyncRequire(dependencyMap[4], dependencyMap.paths);
        const merged = Object.assign(conjureServerWidgetConsentRequest);
        openLazy(tmp7, sheetKey, obj3, "stack");
      } else {
        const tmpResult = ApplicationUtils;
        tmpResult.openOAuth2Modal(conjureServerWidgetConsentRequest);
      }
    }
  }
  try {
    openConsentPrompt(clientId, onTurnedOn, arg2);
    if (fn != null) {
      let tmp6 = fn();
    }
  } catch (tmp7) {
    if (fn != null) {
      fn();
    }
    throw tmp7;
  }
};
