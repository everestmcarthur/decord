// Module ID: 11781
// Function ID: 11782
// Name: ShowSafetyToast
// Dependencies: [5952, 10876, 2]
// Exports: showSafetyToast

// Module 11781 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5952 */;
import ShieldIcon from "ShieldIcon" /* 10876 */;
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
