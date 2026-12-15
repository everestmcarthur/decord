// Module ID: 9095
// Function ID: 9096
// Name: showSearchableDestinationListModal
// Dependencies: [5891, 5873, 1381, 7390, 2]
// Exports: default

// Module 9095 (showSearchableDestinationListModal)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import ChatInputUtils from "ChatInputUtils" /* 5891 */;
import size from "module_2" /* 2 */;

let tmp;
const useIsWindowLarge = tmp(7390);
const result = size.fileFinishedImporting("modules/share/native/showSearchableDestinationListModal.tsx");

export default function showSearchableDestinationListModal(promise, merged, c3) {
  let obj3;
  const obj = ChatInputUtils;
  obj.dismissKeyboard();
  const pushLazy = ModalActionCreatorsDefault.pushLazy;
  ModalActionCreatorsDefault;
  const obj2 = PlatformUtils;
  if (!obj2.isIOS()) {
    obj3 = { presentation: "modal" };
  } else {
    useIsWindowLarge;
  }
  return pushLazy(promise, merged, c3, obj3);
};
