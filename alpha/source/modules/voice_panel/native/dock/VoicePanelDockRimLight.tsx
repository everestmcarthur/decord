// Module ID: 13437
// Function ID: 13438
// Name: VoicePanelDockRimLight
// Dependencies: [19, 21, 1659, 13438, 13442, 2]
// Exports: VoicePanelDockRimLevel

// Module 13437 (VoicePanelDockRimLight)
import Fragment from "Fragment" /* 21 */;
import useVoicePanelDockLevelProps from "useVoicePanelDockLevelProps" /* 13438 */;
import LiveVoiceLevelViewDefault from "LiveVoiceLevelView" /* 13442 */;
import react from "react" /* 19 */;
import module_1659 from "module_1659" /* 1659 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const mutable = module_1659.makeMutable(0);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockRimLight.tsx");

export const voicePanelDockRimOpacity = mutable;
export const DOCK_GLOW_REST_OPACITY = 0.4;
export function VoicePanelDockRimLevel(arg0) {
  let children;
  let style;
  ({ style, children } = arg0);
  const obj = useVoicePanelDockLevelProps;
  const voicePanelDockGlowLevelProps = obj.useVoicePanelDockGlowLevelProps();
  LiveVoiceLevelViewDefault;
  const merged = Object.assign(voicePanelDockGlowLevelProps);
  return <tmp2 style={style} minOpacity={0.04000000000000001} maxOpacity={0.16}>{children}</tmp2>;
}
