// Module ID: 13997
// Function ID: 13998
// Name: conjureSharingFlags
// Dependencies: [5487, 2]
// Exports: conjureSharingFlags

// Module 13997 (conjureSharingFlags)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5487 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/conjureSharingFlags.tsx");

export function conjureSharingFlags(flags, arg1) {
  flags = flags.flags;
  let tmp = null;
  if (null != flags) {
    let tmp5;
    const PUBLIC = ConjureProjectTypes.ConjureProjectFlags.PUBLIC;
    if (arg1) {
      tmp5 = flags | PUBLIC;
    } else {
      tmp5 = flags & ~PUBLIC;
    }
    tmp = tmp5;
  }
  return tmp;
}
