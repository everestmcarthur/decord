// Module ID: 13361
// Function ID: 13362
// Name: useCanSeeEventsInChannelList
// Dependencies: [9281, 9142, 13362, 2]
// Exports: default

// Module 13361 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9142 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9281 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13362 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_scheduled_events/useCanSeeEventsInChannelList.tsx");

export default function useCanSeeEventsInChannelList(arg0) {
  let tmp = useCanCreateAnEventDefault(arg0);
  const arr = useGuildScheduledEventsDefault(arg0);
  let tmp3 = !useIsHubForGuildDefault(arg0);
  useIsHubForGuildDefault(arg0);
  if (tmp3) {
    if (!tmp) {
      tmp = arr.length > 0;
    }
    tmp3 = tmp;
  }
  return tmp3;
};
