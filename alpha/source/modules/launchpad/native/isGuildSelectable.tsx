// Module ID: 20137
// Function ID: 20138
// Name: isGuildSelectable
// Dependencies: [5159, 5886, 9163, 6164, 2]
// Exports: default

// Module 20137 (isGuildSelectable)
import StageInstanceStore from "StageInstanceStore" /* 5159 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5886 */;
import GuildReadStateStore from "GuildReadStateStore" /* 9163 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6164 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/launchpad/native/isGuildSelectable.tsx");

export default function isGuildSelectable(id) {
  let closure_0 = id;
  let tmp2 = !UserGuildSettingsStore.isMuted(id);
  UserGuildSettingsStore.isMuted(id);
  if (tmp2) {
    let hasUnreadResult = GuildReadStateStore.hasUnread(id);
    if (!hasUnreadResult) {
      const _Object = Object;
      let someResult = Object.keys(StageInstanceStore.getStageInstancesByGuild(id)).length > 0;
      if (!someResult) {
        const allApplicationStreams = ApplicationStreamingStore.getAllApplicationStreams();
        someResult = allApplicationStreams.some((guildId) => guildId.guildId === closure_0);
      }
      hasUnreadResult = someResult;
    }
    tmp2 = hasUnreadResult;
  }
  return tmp2;
};
