// Module ID: 7792
// Function ID: 7793
// Name: showNSFWGuildJoinGate
// Dependencies: [5873, 7793, 2125, 2]
// Exports: showNSFWGuildJoinGate

// Module 7792 (showNSFWGuildJoinGate)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_gate/showNSFWGuildJoinGate.native.tsx");

export function showNSFWGuildJoinGate(id) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { guildId: id };
  obj.pushLazy(asyncRequire(7793, dependencyMap.paths), obj2);
}
