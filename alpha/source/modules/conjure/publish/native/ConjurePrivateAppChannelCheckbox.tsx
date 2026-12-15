// Module ID: 19335
// Function ID: 19336
// Name: ConjurePrivateAppChannelCheckbox
// Dependencies: [19, 21, 5307, 575, 5368, 6930, 1113, 4443, 6940, 5826, 2]
// Exports: default

// Module 19335 (ConjurePrivateAppChannelCheckbox)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import react_native from "react-native" /* 5368 */;
import Text_Text from "Text/Text" /* 5826 */;
import Pressables from "Pressables" /* 6930 */;
import FormCheckbox from "FormCheckbox" /* 6940 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { checkbox: obj2 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePrivateAppChannelCheckbox.tsx");

export default function ConjurePrivateAppChannelCheckbox(checked) {
  let accessibilityRole;
  let accessibilityState;
  let closure_129_1;
  let disabled;
  let intl;
  let intl2;
  let items;
  checked = checked.checked;
  ({ onToggle: closure_129_1, disabled } = checked);
  const channelLabel = checked.channelLabel;
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_5();
  const obj = react_native;
  const checkboxA11yNative = obj.useCheckboxA11yNative({ checked, disabled });
  ({ accessibilityRole, accessibilityState } = checkboxA11yNative);
  const obj2 = {
    style: tmp.checkbox,
    accessibilityRole,
    accessibilityState,
    accessibilityLabel: intl.formatToPlainString(_modDef4443["/qaFpv"], { channel: channelLabel }),
    disabled,
    onPress() {
      return closure_1_1(!checked);
    },
    children: items
  };
  const PressableOpacity = Pressables.PressableOpacity;
  intl = intl3.intl;
  items = [_false(FormCheckbox.FormCheckbox, { checked }), ];
  const obj3 = { variant: "body-sm/medium", color: "text-muted", children: intl2.string(_modDef4443.RSyIc9) };
  const Text = Text_Text.Text;
  intl2 = intl3.intl;
  items[1] = _false(Text, obj3);
  return React3(PressableOpacity, obj2);
};
