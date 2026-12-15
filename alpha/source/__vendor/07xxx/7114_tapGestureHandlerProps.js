// Module ID: 7114
// Function ID: 7115
// Name: tapGestureHandlerProps
// Dependencies: [7115, 7113]

// Module 7114 (tapGestureHandlerProps)
import createHandler from "createHandler" /* 7115 */;

let items1;
const items = ["maxDurationMs", "maxDelayMs", "numberOfTaps", "maxDeltaX", "maxDeltaY", "maxDist", "minPointers"];
const obj = { name: "TapGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const tapGestureHandlerProps = items;
export const tapHandlerName = "TapGestureHandler";
export const TapGestureHandler = createHandler(obj);
