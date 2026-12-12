// Module ID: 9105
// Function ID: 9106
// Name: useIsUsingClientTheme
// Dependencies: [9106, 2]
// Exports: default

// Module 9105 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9106 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
