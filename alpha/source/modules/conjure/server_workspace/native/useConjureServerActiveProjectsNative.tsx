// Module ID: 19158
// Function ID: 19159
// Name: useConjureServerActiveProjectsNative
// Dependencies: [5552, 504, 19159, 2]
// Exports: default

// Module 19158 (useConjureServerActiveProjectsNative)
import useConjureServerActiveProjectsCoreDefault from "useConjureServerActiveProjectsCore" /* 19159 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/conjure/server_workspace/native/useConjureServerActiveProjectsNative.tsx");

export default function useConjureServerActiveProjectsNative(arg0, arg1) {
  let closure_0;
  let closure_1;
  _require = arg0;
  importDefault = arg1;
  const items = [ConjureProjectStore];
  const items1 = [arg1, arg0];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    let selectedProjectId = null;
    if (closure_1) {
      selectedProjectId = ConjureProjectStore.getSelectedProjectId(closure_0);
    }
    return selectedProjectId;
  }, items1);
  const obj2 = { projects: useConjureServerActiveProjectsCoreDefault(arg0, arg1, stateFromStores), openProjectId: stateFromStores };
  return obj2;
};
