// Module ID: 7236
// Function ID: 7237
// Name: createHandler
// Dependencies: [7115, 7113]

// Module 7236 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7113 */;
import createHandler from "createHandler" /* 7115 */;

const obj = { name: "PinchGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const pinchHandlerName = "PinchGestureHandler";
export const PinchGestureHandler = createHandler(obj);
