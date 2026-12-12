// Module ID: 16264
// Function ID: 16265
// Dependencies: [16248, 16249, 16265]

// Module 16264
import _mod16248 from "module_16248" /* 16248 */;
import _mod16249 from "module_16249" /* 16249 */;
import _mod16265 from "module_16265" /* 16265 */;

const prop = _mod16248["__core-js_shared__"] || _mod16249("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16265) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
