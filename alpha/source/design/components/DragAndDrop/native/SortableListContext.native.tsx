// Module ID: 15611
// Function ID: 15612
// Name: SortableListContext
// Dependencies: [19, 1082, 2]
// Exports: useSortableListContext

// Module 15611 (SortableListContext)
import Constants from "Constants" /* 1082 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const NOOP = Constants.NOOP;
const obj = { gap: 0, gestureState: "Array", dragRegion: "application", dragSource: "position", dropTarget: "borderRadius", isScrolling: "DARK", scrollPosition: "AnalyticEvents", handleGestureEndCleanup: NOOP, registerItem: NOOP, unregisterItem: NOOP, moveItem: NOOP };
const context = react.createContext(obj);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableListContext.native.tsx");

export const INITIAL_GESTURE_STATE = { mode: null, initialX: 0, initialY: 0, absoluteX: 0, absoluteY: 0 };
export function useSortableListContext() {
  return react.useContext(context);
}
export const SortableListContext = context;
