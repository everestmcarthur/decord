// Module ID: 7070
// Function ID: 7071
// Name: react
// Dependencies: [19, 7071]
// Exports: useBottomSheetModal

// Module 7070 (react)
import react from "react" /* 19 */;
import BottomSheetContext from "BottomSheetContext" /* 7071 */;

const useContext = react.useContext;

export const useBottomSheetModal = () => {
  const tmp = useContext(BottomSheetContext.BottomSheetModalContext);
  if (null === tmp) {
    throw "'BottomSheetModalContext' cannot be null!";
  } else {
    return tmp;
  }
};
