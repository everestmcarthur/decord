// Module ID: 12474
// Function ID: 12475
// Name: conjureMakeYourOwnServerId
// Dependencies: [5167, 7801, 2]
// Exports: default

// Module 12474 (conjureMakeYourOwnServerId)
import ConjureUtils from "ConjureUtils" /* 7801 */;
import GuildStore from "GuildStore" /* 5167 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureMakeYourOwnServerId.tsx");

export default function conjureMakeYourOwnServerId(arg0) {
  let guild = null;
  if (null != arg0) {
    guild = GuildStore.getGuild(arg0);
  }
  let id = null;
  if (null != guild) {
    id = null;
    const obj = ConjureUtils;
    if (obj.canStartConjureProject(guild, "openConjureMakeYourOwn")) {
      id = guild.id;
    }
  }
  return id;
};
