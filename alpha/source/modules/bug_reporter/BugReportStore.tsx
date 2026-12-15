// Module ID: 11081
// Function ID: 11082
// Name: BugReportStore
// Dependencies: [5895, 2]

// Module 11081 (BugReportStore)
import ZustandStore from "ZustandStore" /* 5895 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ isReportOpen: false }));
const result = size.fileFinishedImporting("modules/bug_reporter/BugReportStore.tsx");

export default zustandStore;
