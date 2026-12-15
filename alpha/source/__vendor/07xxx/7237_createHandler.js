// Module ID: 7237
// Function ID: 7238
// Name: createHandler
// Dependencies: [7115, 7113]

// Module 7237 (createHandler)
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7113 */;
import createHandler from "createHandler" /* 7115 */;

const obj = { name: "RotationGestureHandler", allowedProps: baseGestureHandlerProps.baseGestureHandlerProps, config: {} };

export const rotationHandlerName = "RotationGestureHandler";
export const RotationGestureHandler = createHandler(obj);
