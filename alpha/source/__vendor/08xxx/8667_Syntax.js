// Module ID: 8667
// Function ID: 8668
// Name: Syntax
// Dependencies: [8668, 8669, 8670]
// Exports: parse, parseLossless

// Module 8667 (Syntax)
import decodeAstJson2 from "decodeAstJson" /* 8668 */;
import react_nativeDefault from "react-native" /* 8669 */;
import _mod8670 from "module_8670" /* 8670 */;


export const Syntax = _mod8670.Syntax;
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
