// Module ID: 10282
// Function ID: 10283
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10231, 10234, 2]
// Exports: default

// Module 10282 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10231 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10234 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
