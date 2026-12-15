// Module ID: 15531
// Function ID: 15532
// Name: GuildAntiRaidModalActionCreators
// Dependencies: [8609, 5873, 15532, 2125, 2]
// Exports: openReportRaidModal

// Module 15531 (GuildAntiRaidModalActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import GuildAntiRaidConstants from "GuildAntiRaidConstants" /* 8609 */;
import size from "module_2" /* 2 */;

let closure_3 = GuildAntiRaidConstants.GUILD_REPORT_RAID_MOBILE_KEY;
const result = size.fileFinishedImporting("modules/guild_antiraid/GuildAntiRaidModalActionCreators.native.tsx");

export function openReportRaidModal(id) {
  let obj = ModalActionCreatorsDefault;
  const obj2 = {
    onCloseModal: function handleClose() {
      const obj = ModalActionCreatorsDefault;
      obj.popWithKey(closure_1_3);
    },
    guildId: id
  };
  obj.pushLazy(asyncRequire(15532, dependencyMap.paths), obj2, closure_3);
}
