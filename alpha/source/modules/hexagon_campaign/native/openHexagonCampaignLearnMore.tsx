// Module ID: 16689
// Function ID: 16690
// Name: openHexagonCampaignLearnMore
// Dependencies: [5269, 5949, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16689 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5269 */;
import LinkingDefault from "Linking" /* 5949 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
