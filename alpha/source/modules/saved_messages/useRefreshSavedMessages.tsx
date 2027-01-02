// Module ID: 12198
// Function ID: 12199
// Name: useRefreshSavedMessages
// Dependencies: [19, 12199, 2]
// Exports: default

// Module 12198 (useRefreshSavedMessages)
import SavedMessagesActions from "SavedMessagesActions" /* 12199 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/saved_messages/useRefreshSavedMessages.tsx");

export default function useRefreshSavedMessages() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const items = [flag];
  const effect = react.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = SavedMessagesActions;
      const andUpdateSavedMessages = obj.fetchAndUpdateSavedMessages();
    }
  }, items);
};
