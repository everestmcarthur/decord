// Module ID: 11491
// Function ID: 11492
// Name: conjureDictationPadding
// Dependencies: [2]
// Exports: conjureDictationPadding

// Module 11491 (conjureDictationPadding)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/dictation/conjureDictationPadding.tsx");

export function conjureDictationPadding(head, tail) {
  let str = "";
  let str2 = "";
  const obj = /\S$/;
  if (obj.test(head)) {
    str2 = " ";
  }
  const obj2 = { prefix: str2, suffix: str };
  const obj3 = /^[^\s.,!?;:)]/;
  if (obj3.test(tail)) {
    str = " ";
  }
  return obj2;
}
