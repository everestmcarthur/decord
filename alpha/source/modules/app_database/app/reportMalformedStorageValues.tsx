// Module ID: 20502
// Function ID: 20503
// Name: reportMalformedStorageValues
// Dependencies: [5187, 1244, 2]
// Exports: default

// Module 20502 (reportMalformedStorageValues)
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import _mod5187 from "module_5187" /* 5187 */;
import size from "module_2" /* 2 */;

let c3 = false;
const result = size.fileFinishedImporting("modules/app_database/app/reportMalformedStorageValues.tsx");

export default function reportMalformedStorageValues(source) {
  let obj3;
  const tmp = c3;
  if (!tmp) {
    const Stats = _mod5187.Stats;
    const malformedValueCountResult = Stats.malformedValueCount();
    const Stats2 = _mod5187.Stats;
    const malformedEntryCountResult = Stats2.malformedEntryCount();
    const tmp6 = 0 === malformedValueCountResult && 0 === malformedEntryCountResult;
    if (!tmp6) {
      c3 = true;
      const obj2 = { extra: obj3, fingerprint: ["kv-storage-omitted-undecodable-values"] };
      obj3 = { malformed_value_count: malformedValueCountResult, malformed_entry_count: malformedEntryCountResult, source };
      const obj = SentryUtilsDefault;
      obj.captureMessage("kv-storage: omitted undecodable values", obj2, "warning");
    }
  }
};
