// Module ID: 16379
// Function ID: 16380
// Name: useConjureBotProfileFooter
// Dependencies: [11360, 9928, 14503, 2]
// Exports: default

// Module 16379 (useConjureBotProfileFooter)
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9928 */;
import useCanShowConjureContextualEntryPointDefault from "useCanShowConjureContextualEntryPoint" /* 11360 */;
import size from "module_2" /* 2 */;

let tmp;
const useConjureAppCreatorDefault = tmp(14503);
const ConjureBotProfileFooter = "ConjureBotProfileFooter";
const result = size.fileFinishedImporting("modules/conjure/bot_profile/useConjureBotProfileFooter.tsx");

export default function useConjureBotProfileFooter(arg0, arg1) {
  let isConjureMobileEnabled = useCanShowConjureContextualEntryPointDefault(arg1, ConjureBotProfileFooter);
  const obj = ConjureMobileExperiment;
  if (isConjureMobileEnabled) {
    isConjureMobileEnabled = obj.useIsConjureMobileEnabled(isConjureMobileEnabled, ConjureBotProfileFooter);
  }
  let tmp5 = null;
  const tmpResult = useConjureAppCreatorDefault;
  if (isConjureMobileEnabled) {
    tmp5 = arg0;
  }
  const tmpResultResult = tmpResult(tmp5, arg1, isConjureMobileEnabled);
  let tmp7 = null;
  if (isConjureMobileEnabled) {
    if (null != tmpResultResult.creator) {
      tmp7 = tmpResultResult;
    } else {
      tmp7 = null;
    }
  }
  return tmp7;
};
