// Module ID: 21304
// Function ID: 21305
// Name: stringToArray
// Dependencies: [21303, 21305, 21306]

// Module 21304 (stringToArray)
import hasUnicode from "hasUnicode" /* 21303 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21305)(arg0);
  } else {
    tmp3 = tmp(21306)(arg0);
  }
  return tmp3;
};
