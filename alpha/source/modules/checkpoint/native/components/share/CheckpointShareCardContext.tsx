// Module ID: 12650
// Function ID: 12651
// Name: CheckpointShareCardContext
// Dependencies: [19, 6197, 6195, 2]

// Module 12650 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6195 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6197 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
