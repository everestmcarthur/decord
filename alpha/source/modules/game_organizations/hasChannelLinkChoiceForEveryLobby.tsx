// Module ID: 21230
// Function ID: 21231
// Name: hasChannelLinkChoiceForEveryLobby
// Dependencies: [21211, 2]
// Exports: default

// Module 21230 (hasChannelLinkChoiceForEveryLobby)
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 21211 */;
import size from "module_2" /* 2 */;

let closure_0 = GameOrganizationsConstants.GameOrganizationChannelLinkType;
const result = size.fileFinishedImporting("modules/game_organizations/hasChannelLinkChoiceForEveryLobby.tsx");

export default function hasChannelLinkChoiceForEveryLobby(arr, arg1) {
  const constants = arg1;
  return arr.every((item) => {
    let tmp2 = null != tmp;
    if (tmp2) {
      tmp2 = tmp.type === constants.EXISTING || "" !== tmp.new_channel_name;
      const tmp4 = tmp.type === constants.EXISTING || "" !== tmp.new_channel_name;
    }
    return tmp2;
  });
};
