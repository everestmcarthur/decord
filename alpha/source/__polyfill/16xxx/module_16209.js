// Module ID: 16209
// Function ID: 16210
// Dependencies: [16210, 16211, 16219, 16223]

// Module 16209
import _mod16223 from "module_16223" /* 16223 */;
import assign_mod from "assign" /* 16210 */;
import Deflate from "Deflate" /* 16211 */;
import Inflate from "Inflate" /* 16219 */;

const obj = {};
let assign = assign_mod;
assign = assign.assign;
assign(obj, Deflate, Inflate, _mod16223);

export default obj;
