// Module ID: 20665
// Function ID: 20666
// Name: StaffMemberPreloader
// Dependencies: [5167, 1389, 20666, 6699, 2]
// Exports: preloadStaffMembers

// Module 20665 (StaffMemberPreloader)
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6699 */;
import StaffMemberConstants from "StaffMemberConstants" /* 20666 */;
import GuildStore from "GuildStore" /* 5167 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const PRELOAD_SERVER_ID = StaffMemberConstants.PRELOAD_SERVER_ID;
const result = size.fileFinishedImporting("modules/staff/StaffMemberPreloader.tsx");

export function preloadStaffMembers() {
  const currentUser = UserStore.getCurrentUser();
  let isStaffResult;
  if (currentUser != null) {
    isStaffResult = currentUser.isStaff();
  }
  if (isStaffResult) {
    isStaffResult = null != GuildStore.getGuild(PRELOAD_SERVER_ID);
  }
  if (isStaffResult) {
    const obj2 = GuildActionCreatorsDefault;
    const members = obj2.requestMembers(PRELOAD_SERVER_ID, "", 0, false);
  }
}
