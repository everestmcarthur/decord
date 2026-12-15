// Module ID: 15176
// Function ID: 15177
// Name: MarkupLiteralImageRule
// Dependencies: [2074, 5860, 2]

// Module 15176 (MarkupLiteralImageRule)
import _modDef2074 from "module_2074" /* 2074 */;
import MarkupTypes from "MarkupTypes" /* 5860 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2074.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2074.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
