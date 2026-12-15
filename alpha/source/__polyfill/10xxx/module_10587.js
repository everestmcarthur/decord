// Module ID: 10587
// Function ID: 10588
// Dependencies: [19, 21, 10588, 10591, 10595, 10596, 10597]

// Module 10587
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10588 */;
import useCommonVariables from "useCommonVariables" /* 10591 */;
import react3 from "react" /* 10595 */;
import _mod10596 from "module_10596" /* 10596 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export default react.forwardRef((defaultIndex, ref) => {
  const obj = react2;
  const initProps = obj.useInitProps(defaultIndex);
  const dataLength = initProps.dataLength;
  const obj2 = useCommonVariables;
  const commonVariables = obj2.useCommonVariables(initProps);
  const obj3 = { dataLength };
  const usePropsErrorBoundary = react3.usePropsErrorBoundary;
  react3;
  const merged = Object.assign(initProps);
  const propsErrorBoundary = usePropsErrorBoundary(obj3);
  const GlobalStateProvider = _mod10596.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
