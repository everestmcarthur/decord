// Module ID: 10716
// Function ID: 10717
// Dependencies: [19, 21, 10717, 10720, 10724, 10725, 10726]

// Module 10716
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 10717 */;
import useCommonVariables from "useCommonVariables" /* 10720 */;
import react3 from "react" /* 10724 */;
import _mod10725 from "module_10725" /* 10725 */;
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
  const GlobalStateProvider = _mod10725.GlobalStateProvider;
  return <GlobalStateProvider value={{ props: initProps, common: commonVariables }}>{null}</GlobalStateProvider>;
});
