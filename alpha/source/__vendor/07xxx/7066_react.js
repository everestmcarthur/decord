// Module ID: 7066
// Function ID: 7067
// Name: react
// Dependencies: [19, 7067]
// Exports: useBottomSheet

// Module 7066 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 7067 */;

const useContext = react.useContext;

export const useBottomSheet = () => {
  const tmp = useContext(react2.BottomSheetContext);
  if (null === tmp) {
    throw "'useBottomSheet' cannot be used out of the BottomSheet!";
  } else {
    return tmp;
  }
};
