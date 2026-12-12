// Module ID: 11504
// Function ID: 11505
// Name: navigateToThreadCreation
// Dependencies: [8277, 5415, 5801, 2]
// Exports: navigateToThreadCreation

// Module 11504 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8277 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5801);
let result = size.fileFinishedImporting("modules/threads/native/navigateToThreadCreation.tsx");

export function navigateToThreadCreation(channel, Message) {
  const obj = ThreadActionCreatorsDefault;
  const result = obj.openThreadCreationForMobile(channel, undefined, Message);
  const obj2 = NavigationRouteUtils;
  if (!obj2.navigateToCreateThread(channel.guild_id, channel.id)) {
    const tmp3Result = transitionToChannel;
    tmp3Result.transitionToChannel(channel.id);
  }
}
