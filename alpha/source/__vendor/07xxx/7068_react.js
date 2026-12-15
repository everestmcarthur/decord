// Module ID: 7068
// Function ID: 7069
// Name: react
// Dependencies: [19, 7069]
// Exports: useBottomSheetInternal

// Module 7068 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7069 */;

const useContext = react.useContext;

export function useBottomSheetInternal(arg0) {
  const tmp = useContext(react2.BottomSheetInternalContext);
  if (true !== arg0) {
    if (null === tmp) {
      throw "'useBottomSheetInternal' cannot be used out of the BottomSheet!";
    }
  }
  return tmp;
}
