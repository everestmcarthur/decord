// Module ID: 10045
// Function ID: 10046
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10045 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f99644 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f99644);
  new Promise(f99644);
  return obj;
}
