// Module ID: 16877
// Function ID: 16878
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16865, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16877 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16865 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
