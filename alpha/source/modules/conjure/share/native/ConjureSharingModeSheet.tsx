// Module ID: 14004
// Function ID: 14005
// Name: ConjureSharingModeSheet
// Dependencies: [19, 21, 6884, 6031, 9296, 5735, 7773, 7716, 1113, 4443, 7010, 7013, 6933, 2]
// Exports: default

// Module 14004 (ConjureSharingModeSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import LinkIcon from "LinkIcon" /* 6031 */;
import LockIcon from "LockIcon" /* 6884 */;
import TableRadioRow2 from "TableRadioRow" /* 7013 */;
import BottomSheetTitleHeader2 from "BottomSheetTitleHeader" /* 7716 */;
import ActionSheet2 from "ActionSheet" /* 7773 */;
import GlobeEarthIcon from "GlobeEarthIcon" /* 9296 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const ConjureSharingModeSheet_str = "ConjureSharingModeSheet";
let obj = { collaborators: LockIcon.LockIcon, link: LinkIcon.LinkIcon, public: GlobeEarthIcon.GlobeEarthIcon };
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureSharingModeSheet.tsx");

export default function ConjureSharingModeSheet(onChange) {
  let TableRadioGroup;
  let obj2;
  let options;
  let value;
  ({ options, value } = onChange);
  require = value;
  onChange = onChange.onChange;
  let title = onChange.title;
  const items = [onChange, value];
  const callback = react.useCallback((arg0) => {
    obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(ConjureSharingModeSheet_str);
    if (arg0 !== require) {
      onChange(arg0);
    }
  }, items);
  const ActionSheet = ActionSheet2.ActionSheet;
  const BottomSheetTitleHeader = BottomSheetTitleHeader2.BottomSheetTitleHeader;
  if (title == null) {
    const intl = tmp3(1113).intl;
    title = intl.string(onChange(4443).SOmT0e);
  }
  obj = { header: tmp2(BottomSheetTitleHeader, { title }), children: tmp2(TableRadioGroup, obj2) };
  TableRadioGroup = tmp3(7010).TableRadioGroup;
  obj2 = {
    value,
    onChange: callback,
    hasIcons: true,
    children: options.map((value) => {
      obj = { value: value.value, icon: null, label: null, subLabel: null };
      const TableRadioRow = TableRadioRow2.TableRadioRow;
      ({ label: obj.label, description: obj.subLabel } = value);
      return <TableRadioRow key={arg0.value} value={arg0.value} icon={null} label={null} subLabel={null} />;
    })
  };
  return jsx(ActionSheet, obj);
};
export const CONJURE_SHARING_MODE_SHEET_KEY = "ConjureSharingModeSheet";
