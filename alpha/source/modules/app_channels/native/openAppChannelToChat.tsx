// Module ID: 13941
// Function ID: 13942
// Name: openAppChannelToChat
// Dependencies: [5866, 9185, 2]
// Exports: default

// Module 13941 (openAppChannelToChat)
import transitionToChannel from "transitionToChannel" /* 5866 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9185 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_channels/native/openAppChannelToChat.tsx");

export default function openAppChannelToChat(id) {
  const obj = transitionToChannel;
  obj.transitionToChannel(id.id);
  openChannelSecondaryViewChatDefault(id.guild_id, id.id);
};
