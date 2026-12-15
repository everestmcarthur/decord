// Module ID: 19753
// Function ID: 19754
// Name: MemberRowPlaceholder
// Dependencies: [19, 21, 5307, 19747, 2]
// Exports: default

// Module 19753 (MemberRowPlaceholder)
import Fragment from "Fragment" /* 21 */;
import FormRowPlaceholderDefault from "FormRowPlaceholder" /* 19747 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_3 = createStyles.createStyles({ container: { paddingHorizontal: 0 } });
const result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/placeholders/MemberRowPlaceholder.tsx");

export default function MemberRowPlaceholderItem() {
  return jsx(FormRowPlaceholderDefault, { style: closure_3().container });
};
