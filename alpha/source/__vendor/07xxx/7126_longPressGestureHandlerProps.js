// Module ID: 7126
// Function ID: 7127
// Name: longPressGestureHandlerProps
// Dependencies: [7115, 7113]

// Module 7126 (longPressGestureHandlerProps)
import createHandler from "createHandler" /* 7115 */;

let items1;
const items = ["minDurationMs", "maxDist", "numberOfPointers"];
const obj = { name: "LongPressGestureHandler", allowedProps: items1, config: { shouldCancelWhenOutside: true } };
items1 = [...items];

export const longPressGestureHandlerProps = items;
export const longPressHandlerName = "LongPressGestureHandler";
export const LongPressGestureHandler = createHandler(obj);
