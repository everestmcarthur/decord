// Module ID: 13076
// Function ID: 13077
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5321, 5130, 2]
// Exports: default

// Module 13076 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5130 */;
import react2 from "react" /* 5321 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
