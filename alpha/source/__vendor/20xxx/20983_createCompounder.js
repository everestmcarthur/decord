// Module ID: 20983
// Function ID: 20984
// Name: createCompounder
// Dependencies: [5603, 20984, 20988]

// Module 20983 (createCompounder)
import arrayReduce from "arrayReduce" /* 5603 */;
import words from "words" /* 20984 */;
import deburr from "deburr" /* 20988 */;

let closure_2 = RegExp("['\u2019]", "g");

export default function createCompounder(arg0) {
  let closure_0 = arg0;
  return (arg0) => {
    const tmp = arrayReduce;
    const tmp2 = words;
    const str = deburr(arg0);
    return tmp(tmp2(str.replace(closure_2, "")), closure_0, "");
  };
};
