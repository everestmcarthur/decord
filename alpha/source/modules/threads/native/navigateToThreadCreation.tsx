// Module ID: 11591
// Function ID: 11592
// Name: navigateToThreadCreation
// Dependencies: [8345, 5478, 5866, 2]
// Exports: navigateToThreadCreation

// Module 11591 (navigateToThreadCreation)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5478 */;
import ThreadActionCreatorsDefault from "ThreadActionCreators" /* 8345 */;
import size from "module_2" /* 2 */;

let tmp3;
const transitionToChannel = tmp3(5866);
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
