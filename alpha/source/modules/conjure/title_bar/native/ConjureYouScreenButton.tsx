// Module ID: 14704
// Function ID: 14705
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5307, 575, 14705, 1507, 14711, 10963, 14714, 14712, 1113, 4443, 14716, 2]

// Module 14704 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import _modDef4443 from "module_4443" /* 4443 */;
import MagicWandIcon from "MagicWandIcon" /* 10963 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14705 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14711 */;
import getIconSize from "getIconSize" /* 14712 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14714 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14716 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let obj2;
const jsx = Fragment.jsx;
let obj = { dot: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_4 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureYouScreenButton() {
  let accessibilityLabel;
  let hasBadge;
  let working;
  const tmp = closure_4();
  ({ working, hasBadge, accessibilityLabel } = useConjureWandStatusDefault());
  useConjureWandStatusDefault();
  const obj = Link;
  const isFocused = obj.useIsFocused();
  YouScreenNavIconDefault;
  let tmp7Result;
  if (working) {
    const obj3 = { size: getIconSize.ICON_SIZE.md, paused: !isFocused };
    const tmp2Result = ConjureWorkingWandDefault;
    tmp7Result = tmp7(tmp2Result, obj3);
  }
  const intl = tmp5(1113).intl;
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4443.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
