// Module ID: 20205
// Function ID: 20206
// Name: YouSettingsCoachmark
// Dependencies: [20206, 20211, 12141, 2]
// Exports: default, useYouSettingsCoachmark

// Module 20205 (YouSettingsCoachmark)
import useCoachmark from "useCoachmark" /* 12141 */;
import useConsoleConnectionCoachmark from "useConsoleConnectionCoachmark" /* 20206 */;
import useReferralProgramCoachmark from "useReferralProgramCoachmark" /* 20211 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/main_tabs_v2/native/tabs/you/YouSettingsCoachmark.tsx");

export default function YouSettingsCoachmark(buttonRef) {
  buttonRef = buttonRef.buttonRef;
  const merged = Object.assign(buttonRef, Object.assign({ buttonRef: 0 }));
  const obj = useCoachmark;
  const coachmark = obj.useCoachmark(buttonRef, merged);
  return null;
};
export function useYouSettingsCoachmark(disabled) {
  disabled = disabled.disabled;
  const obj = useConsoleConnectionCoachmark;
  let consoleConnectionCoachmark = obj.useConsoleConnectionCoachmark({ disabled });
  const obj2 = useReferralProgramCoachmark;
  if (consoleConnectionCoachmark == null) {
    consoleConnectionCoachmark = obj2.useReferralProgramCoachmark({ disabled });
  }
  if (consoleConnectionCoachmark == null) {
    consoleConnectionCoachmark = null;
  }
  return consoleConnectionCoachmark;
}
