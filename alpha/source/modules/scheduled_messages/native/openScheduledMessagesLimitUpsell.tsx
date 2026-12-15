// Module ID: 10153
// Function ID: 10154
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10102, 10105, 2]
// Exports: default

// Module 10153 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10102 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10105 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
