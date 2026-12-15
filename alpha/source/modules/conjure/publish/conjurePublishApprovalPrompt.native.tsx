// Module ID: 10917
// Function ID: 10918
// Name: conjurePublishApprovalPrompt
// Dependencies: [10915, 10918, 6014, 2]
// Exports: promptPublishApproval

// Module 10917 (conjurePublishApprovalPrompt)
import LinkingDefault from "Linking" /* 6014 */;
import ConjurePublishBlockedSheetDefault from "ConjurePublishBlockedSheet" /* 10918 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishApprovalPrompt.native.tsx");

export function promptPublishApproval(approval_url, c4) {
  _require = approval_url;
  let obj = require("conjurePublishApproval");
  const publishApprovalKindResult = obj.publishApprovalKind(approval_url);
  const obj2 = require("conjurePublishApproval");
  const tmp = _require;
  if (obj2.validPublishApproval(approval_url, publishApprovalKindResult)) {
    const tmp6 = ConjurePublishBlockedSheetDefault;
    tmp6(tmp(10915).PUBLISH_APPROVAL_BLOCKED_REASONS[publishApprovalKindResult], c4, () => {
      const obj = LinkingDefault;
      obj.openURL(approval_url);
    });
  }
}
