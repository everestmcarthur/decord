// Module ID: 16788
// Function ID: 16789
// Name: openHexagonCampaignLearnMore
// Dependencies: [5332, 6014, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16788 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5332 */;
import LinkingDefault from "Linking" /* 6014 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
