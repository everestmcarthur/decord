// Module ID: 5582
// Function ID: 5583
// Name: getAllKeysIn
// Dependencies: [656, 5567, 5565]

// Module 5582 (getAllKeysIn)
import baseGetAllKeys from "baseGetAllKeys" /* 656 */;
import _mod5565 from "module_5565" /* 5565 */;
import keysIn from "keysIn" /* 5567 */;


export default function getAllKeysIn(arg0) {
  const tmp = baseGetAllKeys;
  const tmp2 = keysIn;
  return tmp(arg0, tmp2, _mod5565);
};
