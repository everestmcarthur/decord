// Module ID: 17197
// Function ID: 17198
// Name: bountyError
// Dependencies: [17182, 6017, 17198, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17197 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6017 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17182 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17198 */;
import size from "module_2" /* 2 */;

const duration = BountiesModalConstants.BOUNTY_REWARD_CLAIM_FAILED_TOAST_DURATION_MS;
const result = size.fileFinishedImporting("modules/quests/native/BountiesModal/bountyError.tsx");

export function openBountyRewardClaimErrorToast(code) {
  let obj2;
  const obj = { text: obj2.resolveBountyRewardClaimErrorMessage(code), variant: "critical", duration };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  obj2 = BountyRewardClaimErrorUtils;
  open("QUESTS_BOUNTIES_REWARD_CLAIM_FAILED", obj);
}
