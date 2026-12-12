// Module ID: 15104
// Function ID: 15105
// Name: useBoardWidgets
// Dependencies: [19, 14983, 15105, 2]
// Exports: useBoardWidgets

// Module 15104 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14983 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15105 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
