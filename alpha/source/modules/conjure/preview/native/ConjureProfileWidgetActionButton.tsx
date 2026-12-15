// Module ID: 19350
// Function ID: 19351
// Name: ConjureProfileWidgetActionButton
// Dependencies: [19, 17, 5486, 1071, 21, 5307, 575, 19351, 15981, 10902, 6018, 15986, 1113, 4443, 5840, 5826, 504, 2]
// Exports: default

// Module 19350 (ConjureProfileWidgetActionButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import components_Button_Button from "components/Button/Button" /* 5840 */;
import toastUtils from "toastUtils" /* 6018 */;
import openConjureDestination from "openConjureDestination" /* 10902 */;
import useConjureAddWidgetToProfileDefault from "useConjureAddWidgetToProfile" /* 15981 */;
import turnOnConjureServerWidgetDefault from "turnOnConjureServerWidget" /* 15986 */;
import useConjureProfileWidgetActionDefault from "useConjureProfileWidgetAction" /* 19351 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
function ProfileWidgetAction(project) {
  let Button;
  let intl2;
  let intl3;
  let items;
  let obj15;
  let obj7;
  project = project.project;
  const tmp = closure_8();
  const tmp4 = useConjureProfileWidgetActionDefault(project, true);
  let obj = { showToast: toastUtils.showToast, turnOnServerWidget: turnOnConjureServerWidgetDefault };
  const tmp5 = useConjureAddWidgetToProfileDefault;
  const openOwnProfileWidgets = openConjureDestination.openOwnProfileWidgets;
  const tmp5Result = tmp5(project, openOwnProfileWidgets, obj);
  const intl = intl4.intl;
  const stringResult = intl.string(_modDef4443.B6hJQC);
  if ("publish_first" === tmp4) {
    const obj2 = { style: tmp.container, children: items };
    const obj3 = { variant: "primary", size: "sm", text: stringResult, disabled: true, onPress: NOOP };
    items = [metroRequire(components_Button_Button.Button, obj3), ];
    const obj4 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.hint, children: intl3.string(_modDef4443.kDnsfQ) };
    const Text = tmp6(5826).Text;
    intl3 = tmp6(1113).intl;
    items[1] = metroRequire(Text, obj4);
    return metroImportDefault(View, obj2);
  } else if ("add" === tmp4) {
    const obj6 = { style: tmp.container, children: metroRequire(components_Button_Button.Button, obj7) };
    obj7 = { variant: "primary", size: "sm", text: stringResult, loading: null, disabled: null, onPress: null };
    ({ adding: obj5.loading, disabled: obj5.disabled, add: obj5.onPress } = tmp5Result);
    return metroRequire(View, obj6);
  } else if ("open" === tmp4) {
    const obj8 = { style: tmp.container, children: metroRequire(Button, obj15) };
    obj15 = {
      variant: "secondary",
      size: "sm",
      text: intl2.string(_modDef4443["+W6q0F"]),
      onPress() {
          const obj = openConjureDestination;
          return obj.openOwnProfileWidgets();
        }
    };
    Button = tmp6(5840).Button;
    intl2 = tmp6(1113).intl;
    return metroRequire(View, obj8);
  } else {
    return null;
  }
}
const View = react_native.View;
const NOOP = Constants.NOOP;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { container: obj2, hint: { textAlign: "center" } };
obj2 = { marginTop: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureProfileWidgetActionButton.tsx");

export default function ConjureProfileWidgetActionButton(projectId) {
  projectId = projectId.projectId;
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { project: stateFromStores };
    tmp2 = closure_6(ProfileWidgetAction, obj2);
  }
  return tmp2;
};
