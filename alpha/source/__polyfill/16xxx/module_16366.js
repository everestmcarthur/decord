// Module ID: 16366
// Function ID: 16367
// Dependencies: [16346, 16367]

// Module 16366
import _mod16346 from "module_16346" /* 16346 */;
import _mod16367 from "module_16367" /* 16367 */;

let tmp4;
let tmp = _mod16346.process && _mod16346.process.versions;
if (!tmp) {
  tmp = _mod16346.Deno && _mod16346.Deno.version;
  _mod16346.Deno && _mod16346.Deno.version;
}
let tmp3;
if (tmp && tmp.v8) {
  let num3;
  const parts = str.split(".");
  if (parts[0] <= 0) {
    num3 = +parts[0] + parts[1];
  } else {
    num3 = 1;
  }
  tmp3 = num3;
  tmp4 = parts;
}
let match1 = !tmp3 && _mod16367;
if (match1) {
  const str3 = _mod16367;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16367;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
