// Module ID: 7244
// Function ID: 7245
// Name: react
// Dependencies: [19, 7072]
// Exports: useBottomSheetGestureHandlers

// Module 7244 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7072 */;

const useContext = react.useContext;

export const useBottomSheetGestureHandlers = () => {
  const tmp = useContext(react2.BottomSheetGestureHandlersContext);
  if (null === tmp) {
    throw "'useBottomSheetGestureHandlers' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
