// Module ID: 12734
// Function ID: 12735
// Name: CheckpointShareCardContext
// Dependencies: [19, 6262, 6260, 2]

// Module 12734 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6260 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6262 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
