// Module ID: 13081
// Function ID: 13082
// Name: ScheduledMessageDraftCoachmarkHooks
// Dependencies: [32, 5138, 9791, 2]
// Exports: useScheduledMessageDraftCoachmarkState

// Module 13081 (ScheduledMessageDraftCoachmarkHooks)
import dismissible_content from "dismissible_content" /* 5138 */;
import useSelectedDismissibleContent2 from "useSelectedDismissibleContent" /* 9791 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let closure_3 = dismissible_content.DismissibleContent.SCHEDULED_MESSAGES_DRAFT_COACHMARK;
const result = size.fileFinishedImporting("modules/scheduled_messages/ScheduledMessageDraftCoachmarkHooks.tsx");

export function useScheduledMessageDraftCoachmarkState(isEligible) {
  let items1;
  isEligible = isEligible.isEligible;
  const useSelectedDismissibleContent = useSelectedDismissibleContent2.useSelectedDismissibleContent;
  useSelectedDismissibleContent2;
  if (isEligible) {
    const items = [closure_3];
    items1 = items;
  } else {
    items1 = [];
  }
  const tmp3 = _slicedToArray(useSelectedDismissibleContent(items1), 2);
  return { isCoachmarkVisible: tmp3[0] === closure_3, dismissCoachmark: tmp3[1] };
}
