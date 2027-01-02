// Module ID: 20572
// Function ID: 20573
// Name: useVoicePanelNavArrowPressed
// Dependencies: [19, 12271, 12272, 2]
// Exports: default

// Module 20572 (useVoicePanelNavArrowPressed)
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 12271 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useVoicePanelNavArrowPressed.tsx");

export default function useVoicePanelNavArrowPressed() {
  let dismissPanel;
  let focused;
  let setFocused;
  const context = dismissPanel.useContext(focused(setFocused[2]));
  focused = context.focused;
  setFocused = context.setFocused;
  dismissPanel = context.dismissPanel;
  const controlsSpecs = context.controlsSpecs;
  const items = [focused, controlsSpecs, dismissPanel, setFocused];
  return dismissPanel.useCallback(() => {
    const value = focused.get();
    let id;
    if (value != null) {
      id = value.id;
    }
    if (null != id) {
      let flag;
      if (controlsSpecs.get().mode !== VoicePanelControlsModes.DRAWER) {
        setFocused(null);
        flag = true;
      }
      return flag;
    }
    flag = dismissPanel();
  }, items);
};
