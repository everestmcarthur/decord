// Module ID: 11866
// Function ID: 11867
// Name: ShowSafetyToast
// Dependencies: [6017, 10966, 2]
// Exports: showSafetyToast

// Module 11866 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6017 */;
import ShieldIcon from "ShieldIcon" /* 10966 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  let id;
  let text;
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  const obj2 = { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" };
  obj.open(id, obj2);
}
