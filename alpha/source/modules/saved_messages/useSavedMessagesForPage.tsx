// Module ID: 11597
// Function ID: 11598
// Name: useSavedMessagesForPage
// Dependencies: [32, 19, 11596, 11592, 11598, 11600, 504, 1257, 2]
// Exports: default

// Module 11597 (useSavedMessagesForPage)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11592 */;
import useRefreshSavedMessagesDefault from "useRefreshSavedMessages" /* 11598 */;
import useBookmarksPaginationDefault from "useBookmarksPagination" /* 11600 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import SavedMessagesStore from "SavedMessagesStore" /* 11596 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault, map;

function getSavedMessagesForType(arg0) {
  if (SavedMessagesTypes.SavedMessageSortTypes.BOOKMARK === arg0) {
    return SavedMessagesStore.getMessageBookmarks();
  } else if (SavedMessagesTypes.SavedMessageSortTypes.REMINDER === arg0) {
    return SavedMessagesStore.getMessageReminders();
  } else {
    return SavedMessagesStore.getSavedMessages();
  }
}
let _slicedToArray = _slicedToArray_mod;
const result = size.fileFinishedImporting("modules/saved_messages/useSavedMessagesForPage.tsx");

export default function useSavedMessagesForPage() {
  let _undefined;
  let c1;
  let c2;
  let closure_3;
  let items1;
  let obj2;
  const f102164 = (saveData) => saveData.saveData;
  let ALL = arg0;
  if (arg0 === undefined) {
    let tmp = ALL;
    let tmp2 = dependencyMap;
    ALL = ALL(11592).SavedMessageSortTypes.ALL;
  }
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  let tmp3 = _slicedToArray(react.useState(() => {
    let messageBookmarks;
    const tmp = ALL;
    if (SavedMessagesTypes.SavedMessageSortTypes.BOOKMARK === ALL) {
      messageBookmarks = SavedMessagesStore.getMessageBookmarks();
    } else if (SavedMessagesTypes.SavedMessageSortTypes.REMINDER === tmp) {
      messageBookmarks = SavedMessagesStore.getMessageReminders();
    } else {
      messageBookmarks = SavedMessagesStore.getSavedMessages();
    }
    return messageBookmarks.map(f102164);
  }), 2);
  [c1, c2] = tmp3;
  _slicedToArray = react.useRef(SavedMessagesStore.getIsStale());
  let items = [ALL];
  const effect = react.useEffect(() => {
    let ref;
    function handleChange() {
      lastChanged = SavedMessagesStore.getLastChanged();
      if (lastChanged !== lastChanged) {
        if (ref.current) {
          if (!SavedMessagesStore.getIsStale()) {
            let messageBookmarks;
            tmp9.current = false;
            let tmp2 = c2;
            let tmp3 = ALL;
            let tmp5 = dependencyMap;
            const tmp4 = require;
            if (SavedMessagesTypes.SavedMessageSortTypes.BOOKMARK === ALL) {
              messageBookmarks = obj.getMessageBookmarks();
            } else if (tmp4(11592).SavedMessageSortTypes.REMINDER === tmp3) {
              messageBookmarks = obj.getMessageReminders();
            } else {
              messageBookmarks = obj.getSavedMessages();
            }
            tmp2(messageBookmarks.map(f102164));
          }
        }
        c2((arg0) => {
          let items = [...arg0];
          const arr2 = closure_2_6(lastChanged);
          map = new Map(arr2.map((saveData) => {
            const items = [saveData.saveData.messageId, saveData];
            return items;
          }));
          const iter = arg0[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let tmp2 = nextResult;
            if (map.has(nextResult.messageId)) {
              let deleteResult = map.delete(tmp2.messageId);
            } else {
              let spliceResult = items.splice(items.indexOf(tmp2), 1);
            }
            continue;
          }
          const values = map.values();
          for (const item10046 of values) {
            let arr = items.push(item10046.saveData);
            continue;
          }
          return items;
        });
      }
    }
    let lastChanged = SavedMessagesStore.getLastChanged();
    SavedMessagesStore.addChangeListener(handleChange);
    return () => {
      SavedMessagesStore.removeChangeListener(handleChange);
    };
  }, items);
  let tmp5 = useRefreshSavedMessagesDefault();
  const tmp6 = useBookmarksPaginationDefault;
  const obj = {
    savedMessages: obj2.useStateFromStoresArray(items1, () => {
      let savedMessage;
      const mapped = _undefined.map((channelId) => savedMessage.getSavedMessage(channelId.channelId, channelId.messageId));
      return mapped.filter(GlobalUtils.isNotNullish);
    })
  };
  items1 = [SavedMessagesStore];
  const tmp6Result = tmp6(ALL !== ALL(11592).SavedMessageSortTypes.REMINDER);
  obj2 = ALL(504);
  const merged = Object.assign(tmp6Result);
  return obj;
};
