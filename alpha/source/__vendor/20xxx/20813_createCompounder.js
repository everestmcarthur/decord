// Module ID: 20813
// Function ID: 20814
// Name: createCompounder
// Dependencies: [5539, 20814, 20818]

// Module 20813 (createCompounder)
import arrayReduce from "arrayReduce" /* 5539 */;
import words from "words" /* 20814 */;
import deburr from "deburr" /* 20818 */;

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
