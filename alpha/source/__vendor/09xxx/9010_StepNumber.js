// Module ID: 9010
// Function ID: 9011
// Name: StepNumber
// Dependencies: [9003, 19, 17, 21, 9007]
// Exports: StepNumber

// Module 9010 (StepNumber)
import react2 from "react" /* 19 */;
import styles from "styles" /* 9007 */;
import module_9003 from "module_9003" /* 9003 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;

const react = module_9003(react2);

export function StepNumber(arg0) {
  let i;
  let index;
  let style;
  ({ i, index, style } = arg0);
  const jsx = Fragment.jsx;
  const View = react_native.View;
  ({ testID: "" + index + "th-step", style, children: i });
  return <View style={styles.styles.stepNumber}>{null}</View>;
}
