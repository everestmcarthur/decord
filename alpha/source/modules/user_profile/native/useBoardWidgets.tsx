// Module ID: 15661
// Function ID: 15662
// Name: useBoardWidgets
// Dependencies: [19, 15583, 15662, 2]
// Exports: useBoardWidgets

// Module 15661 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15583 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15662 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
