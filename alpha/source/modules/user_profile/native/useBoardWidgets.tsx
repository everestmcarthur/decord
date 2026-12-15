// Module ID: 15194
// Function ID: 15195
// Name: useBoardWidgets
// Dependencies: [19, 15073, 15195, 2]
// Exports: useBoardWidgets

// Module 15194 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15073 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15195 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
