// Module ID: 17504
// Function ID: 17505
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17492, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17504 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17492 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
