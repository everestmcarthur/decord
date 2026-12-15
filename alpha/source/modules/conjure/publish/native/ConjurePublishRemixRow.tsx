// Module ID: 19337
// Function ID: 19338
// Name: ConjurePublishRemixRow
// Dependencies: [19, 21, 7012, 7776, 1113, 4443, 2]
// Exports: default

// Module 19337 (ConjurePublishRemixRow)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import TableRowGroup2 from "TableRowGroup" /* 7012 */;
import TableSwitchRow2 from "TableSwitchRow" /* 7776 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishRemixRow.tsx");

export default function ConjurePublishRemixRow(remix) {
  let c0;
  let canChange;
  let intl;
  let intl2;
  let tmp;
  let tmp7;
  let value;
  c0 = undefined;
  ({ value, setValue: c0, canChange } = remix.remix);
  let tmp3Result = null;
  if (null != value) {
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    ({
      label: intl.string(_modDef4443.ZwhEmP),
      subLabel: intl2.string(_modDef4443.llZUpk),
      value: "public" === value,
      disabled: tmp7,
      onValueChange(arg0) {
          let str = "collaborators";
          const tmp = c0;
          if (arg0) {
            str = "public";
          }
          return tmp(str);
        }
    });
    const TableSwitchRow = TableSwitchRow2.TableSwitchRow;
    intl = intl3.intl;
    intl2 = intl3.intl;
    let str = "public";
    tmp7 = !canChange;
    if (canChange) {
      tmp7 = tmp;
    }
    const obj2 = { hasIcons: false, children: null };
    tmp3Result = tmp3(TableRowGroup, obj2);
  }
  return tmp3Result;
};
