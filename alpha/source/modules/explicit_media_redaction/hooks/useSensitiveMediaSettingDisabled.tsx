// Module ID: 16976
// Function ID: 16977
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16964, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16976 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16964 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
