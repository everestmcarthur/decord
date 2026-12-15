// Module ID: 21224
// Function ID: 21225
// Name: AgeUpdateFooter
// Dependencies: [19, 21, 5307, 5826, 1113, 3309, 8106, 5962, 2]
// Exports: default

// Module 21224 (AgeUpdateFooter)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3309 from "module_3309" /* 3309 */;
import Text_Text from "Text/Text" /* 5826 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5962 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8106 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ text: { textAlign: "center" } });
const result = size.fileFinishedImporting("modules/parental_consent/native/AgeUpdateFooter.tsx");

export default function AgeUpdateFooter() {
  closure_4();
  const Text = Text_Text.Text;
  const intl = intl2.intl;
  let obj2 = {
    handleAgeVerifyHook() {
      const obj = AgeVerificationActionCreatorsDefault;
      const obj2 = { entryPoint: AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PARENTAL_CONSENT_LOCKOUT };
      return obj.showAgeVerificationGetStartedModal(obj2);
    }
  };
  return <Text variant="body-md/medium" color="text-muted" style={closure_4().text}>{intl.format(_modDef3309.ifObbX, obj2)}</Text>;
};
