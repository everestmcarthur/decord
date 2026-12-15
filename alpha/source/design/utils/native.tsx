// Module ID: 5467
// Function ID: 5468
// Name: native
// Dependencies: [2, 5468, 5469, 5470, 5329]

// Module 5467 (native)
import themes from "themes" /* 5329 */;
import getNodeText from "getNodeText" /* 5468 */;
import mergeProps from "mergeProps" /* 5469 */;
import useFocus from "useFocus" /* 5470 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/utils/native.tsx");
const getNodeText_export = getNodeText.getNodeText;
const mergeProps_export = mergeProps.mergeProps;
const useFocus_export = useFocus.useFocus;

export { getNodeText_export as getNodeText };
export const chainCallbacks = mergeProps.chainCallbacks;
export { mergeProps_export as mergeProps };
export const mergeRefs = mergeProps.mergeRefs;
export { useFocus_export as useFocus };
export const isThemeLight = themes.isThemeLight;
export const isThemeDark = themes.isThemeDark;
