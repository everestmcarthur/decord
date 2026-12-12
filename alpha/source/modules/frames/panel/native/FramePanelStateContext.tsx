// Module ID: 20065
// Function ID: 20066
// Name: FramePanelStateContext
// Dependencies: [19, 20042, 2]

// Module 20065 (FramePanelStateContext)
import ActivityPanelStateContext from "ActivityPanelStateContext" /* 20042 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const context = react.createContext(ActivityPanelStateContext.activityPanelStateContextDefault);
const result = size.fileFinishedImporting("modules/frames/panel/native/FramePanelStateContext.tsx");

export default context;
