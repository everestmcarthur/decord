// Module ID: 13853
// Function ID: 13854
// Name: openAppChannelToChat
// Dependencies: [5801, 9113, 2]
// Exports: default

// Module 13853 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5801 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
