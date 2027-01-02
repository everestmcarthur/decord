// Module ID: 16906
// Function ID: 16907
// Dependencies: [16886, 16907]

// Module 16906
import _mod16886 from "module_16886" /* 16886 */;
import _mod16907 from "module_16907" /* 16907 */;

let tmp4;
let tmp = _mod16886.process && _mod16886.process.versions;
if (!tmp) {
  tmp = _mod16886.Deno && _mod16886.Deno.version;
  _mod16886.Deno && _mod16886.Deno.version;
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
let match1 = !tmp3 && _mod16907;
if (match1) {
  const str3 = _mod16907;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16907;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
