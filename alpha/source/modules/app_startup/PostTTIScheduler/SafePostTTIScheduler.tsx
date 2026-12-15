// Module ID: 9899
// Function ID: 9900
// Name: SafePostTTIScheduler
// Dependencies: [9900, 2]
// Exports: waitSafelyForPostTTI

// Module 9899 (SafePostTTIScheduler)
import PostTTIScheduler from "PostTTIScheduler" /* 9900 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_startup/PostTTIScheduler/SafePostTTIScheduler.tsx");

export function waitSafelyForPostTTI(arg0) {
  let num = arg0;
  if (arg0 === undefined) {
    num = 4000;
  }
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    const timeout = setTimeout(() => {
      closure_0();
    }, num);
    const obj = PostTTIScheduler;
    obj.schedulePostTTIEvent(() => {
      clearTimeout(closure_1);
      closure_0();
    });
  });
  return promise;
}
