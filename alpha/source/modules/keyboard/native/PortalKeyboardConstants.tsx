// Module ID: 13011
// Function ID: 13012
// Name: PortalKeyboardConstants
// Dependencies: [6995, 2]

// Module 13011 (PortalKeyboardConstants)
import BottomSheetModal from "BottomSheetModal" /* 6995 */;
import size from "module_2" /* 2 */;

const keyboardAnimationConfigs = BottomSheetModal.getKeyboardAnimationConfigs("keyboard", 250);
const result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardConstants.tsx");

export const KEYBOARD_ANIMATION_DURATION = 250;
export const KEYBOARD_ANIMATION_CONFIG = keyboardAnimationConfigs;
