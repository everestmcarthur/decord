// Module ID: 13095
// Function ID: 13096
// Name: PortalKeyboardConstants
// Dependencies: [7060, 2]

// Module 13095 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 7060 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
