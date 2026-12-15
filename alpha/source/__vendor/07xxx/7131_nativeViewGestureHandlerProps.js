// Module ID: 7131
// Function ID: 7132
// Name: nativeViewGestureHandlerProps
// Dependencies: [7113, 7115]

// Module 7131 (nativeViewGestureHandlerProps)
import createHandlerDefault from "createHandler" /* 7115 */;

const items = ["shouldActivateOnStart", "disallowInterruption"];
const items1 = [...items];

export const nativeViewGestureHandlerProps = items;
export const nativeViewProps = items1;
export const nativeViewHandlerName = "NativeViewGestureHandler";
export const NativeViewGestureHandler = createHandlerDefault({ name: "NativeViewGestureHandler", allowedProps: items1, config: {} });
