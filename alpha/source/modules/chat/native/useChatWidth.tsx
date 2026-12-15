// Module ID: 11981
// Function ID: 11982
// Name: useChatWidth
// Dependencies: [19, 11982, 5481, 5483, 11983, 2]
// Exports: default

// Module 11981 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5481 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5483 */;
import reactDefault from "react" /* 11982 */;
import useDrawerWidth from "useDrawerWidth" /* 11983 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/chat/native/useChatWidth.tsx");

export default function useChatWidth(arg0) {
  let context = react.useContext(reactDefault);
  const isChatLockedOpen = useChatLayoutDefault().isChatLockedOpen;
  const width = useBaseAppContainerDimensionsDefault().width;
  useDrawerWidth;
  if (null == context) {
    let tmp5;
    if (null == arg0) {
      let diff = width;
      if (isChatLockedOpen) {
        diff = width - tmp3;
      }
      tmp5 = diff;
    } else {
      tmp5 = width;
    }
    context = tmp5;
  }
  return context;
};
