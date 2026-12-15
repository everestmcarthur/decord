// Module ID: 15887
// Function ID: 15888
// Name: useConjurePresenceActivityImage
// Dependencies: [5314, 6114, 15888, 2]
// Exports: default

// Module 15887 (useConjurePresenceActivityImage)
import shared from "shared" /* 5314 */;
import useThemeDefault from "useTheme" /* 6114 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15888 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
