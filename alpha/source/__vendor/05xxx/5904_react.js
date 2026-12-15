// Module ID: 5904
// Function ID: 5905
// Name: react
// Dependencies: [19, 5901]
// Exports: usePortalState

// Module 5904 (react)
import react from "react" /* 19 */;
import react2 from "react" /* 5901 */;

const useContext = react.useContext;

export const usePortalState = function(arg0) {
  const tmp = useContext(react2.PortalStateContext);
  if (null === tmp) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("'PortalStateContext' cannot be null, please add 'PortalProvider' to the root component.");
    throw error;
  } else {
    return tmp[arg0] || [];
  }
};
