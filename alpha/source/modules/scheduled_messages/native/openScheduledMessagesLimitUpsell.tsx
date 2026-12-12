// Module ID: 10081
// Function ID: 10082
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10030, 10033, 2]
// Exports: default

// Module 10081 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10030 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10033 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
