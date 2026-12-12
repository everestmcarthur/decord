// Module ID: 10993
// Function ID: 10994
// Name: BugReportStore
// Dependencies: [5830, 2]

// Module 10993 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5830 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
