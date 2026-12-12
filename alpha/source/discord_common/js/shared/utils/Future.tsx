// Module ID: 9973
// Function ID: 9974
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9973 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f99073 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f99073);
  new Promise(f99073);
  return obj;
}
