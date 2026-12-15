// Module ID: 20994
// Function ID: 20995
// Name: stringToArray
// Dependencies: [20993, 20995, 20996]

// Module 20994 (stringToArray)
import hasUnicode from "hasUnicode" /* 20993 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20995)(arg0);
  } else {
    tmp3 = tmp(20996)(arg0);
  }
  return tmp3;
};
