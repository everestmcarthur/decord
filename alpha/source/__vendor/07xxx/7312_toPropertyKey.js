// Module ID: 7312
// Function ID: 7313
// Name: toPropertyKey
// Dependencies: [7313, 7314]

// Module 7312 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7313 */;
import _typeof from "_typeof" /* 7314 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
