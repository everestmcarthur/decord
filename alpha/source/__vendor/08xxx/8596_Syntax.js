// Module ID: 8596
// Function ID: 8597
// Name: Syntax
// Dependencies: [8597, 8598, 8599]
// Exports: parse, parseLossless

// Module 8596 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8597 */;
import react_nativeDefault from "react-native" /* 8598 */;
import _mod8599 from "module_8599" /* 8599 */;


export const Syntax = _mod8599.Syntax;
export function parse(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseToAstString = react_nativeDefault.parseToAstString;
  react_nativeDefault;
  return decodeAstJson(parseToAstString(arg0, arg1, arg2));
}
export function parseLossless(arg0, arg1, arg2) {
  const decodeAstJson = decodeAstJson2.decodeAstJson;
  decodeAstJson2;
  const parseLosslessToAstString = react_nativeDefault.parseLosslessToAstString;
  react_nativeDefault;
  return decodeAstJson(parseLosslessToAstString(arg0, arg1, arg2));
}
