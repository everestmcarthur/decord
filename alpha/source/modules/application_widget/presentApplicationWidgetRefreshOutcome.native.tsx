// Module ID: 15188
// Function ID: 15189
// Name: presentApplicationWidgetRefreshOutcome
// Dependencies: [15189, 6017, 11077, 6016, 2]
// Exports: default

// Module 15188 (presentApplicationWidgetRefreshOutcome)
import ToastUtils from "ToastUtils" /* 6016 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6017 */;
import RetryIcon from "RetryIcon" /* 11077 */;
import applicationWidgetRefreshOutcomeDefault from "applicationWidgetRefreshOutcome" /* 15189 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/application_widget/presentApplicationWidgetRefreshOutcome.native.tsx");

export default function presentApplicationWidgetRefreshOutcome(arg0) {
  const tmp3 = applicationWidgetRefreshOutcomeDefault(arg0);
  const text = tmp3.text;
  if (tmp3.ok) {
    const obj2 = { text, icon: RetryIcon.RetryIcon };
    const open = tmp(6017).open;
    ToastActionCreatorsDefault;
    open("APPLICATION_WIDGET_REFRESH", obj2);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
};
