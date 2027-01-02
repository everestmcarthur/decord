// Module ID: 9815
// Function ID: 9816
// Name: GameProfileReportButton
// Dependencies: [19, 21, 5835, 9611, 5974, 9816, 2128, 9816, 5940, 1114, 2]
// Exports: default

// Module 9815 (GameProfileReportButton)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9611 */;
import GameDetectionReportModal from "GameDetectionReportModal" /* 9816 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileReportButton.tsx");

export default function GameProfileReportButton(applicationId) {
  applicationId = applicationId.applicationId;
  const trackAction = applicationId.trackAction;
  const items = [applicationId, trackAction];
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.Feedback);
    const pushLazy = ModalActionCreatorsDefault.pushLazy;
    const obj2 = { applicationId };
    ModalActionCreatorsDefault;
    const tmp4 = asyncRequire(9816, dependencyMap.paths);
    pushLazy(tmp4, obj2, GameDetectionReportModal.MODAL_KEY);
  }, items);
  const Button = applicationId(5940).Button;
  const intl = applicationId(1114).intl;
  return <Button variant="secondary" size="md" text={intl.string(applicationId(1114).t.qP2cXd)} onPress={callback} />;
};
