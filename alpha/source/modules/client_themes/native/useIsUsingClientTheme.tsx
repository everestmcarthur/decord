// Module ID: 9177
// Function ID: 9178
// Name: useIsUsingClientTheme
// Dependencies: [9178, 2]
// Exports: default

// Module 9177 (useIsUsingClientTheme)
import useActiveTheme from "useActiveTheme" /* 9178 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/useIsUsingClientTheme.tsx");

export default function useIsUsingClientTheme() {
  const obj = useActiveTheme;
  return obj.useIsClientThemeOrCustomThemeActive();
};
