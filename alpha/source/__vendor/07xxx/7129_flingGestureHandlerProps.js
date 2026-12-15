// Module ID: 7129
// Function ID: 7130
// Name: flingGestureHandlerProps
// Dependencies: [7115, 7113]

// Module 7129 (flingGestureHandlerProps)
import createHandler from "createHandler" /* 7115 */;

let items1;
const items = ["numberOfPointers", "direction"];
const obj = { name: "FlingGestureHandler", allowedProps: items1, config: {} };
items1 = [...items];

export const flingGestureHandlerProps = items;
export const flingHandlerName = "FlingGestureHandler";
export const FlingGestureHandler = createHandler(obj);
