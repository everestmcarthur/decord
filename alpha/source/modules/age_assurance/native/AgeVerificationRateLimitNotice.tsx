// Module ID: 8173
// Function ID: 8174
// Name: AgeVerificationRateLimitNotice
// Dependencies: [19, 21, 8162, 8169, 1113, 3665, 2]
// Exports: default

// Module 8173 (AgeVerificationRateLimitNotice)
import Fragment from "Fragment" /* 21 */;
import _modDef3665 from "module_3665" /* 3665 */;
import AgeVerificationRateLimit from "AgeVerificationRateLimit" /* 8162 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationRateLimitNotice.tsx");

export default function AgeVerificationRateLimitNotice() {
  let tmp3 = null;
  const obj = AgeVerificationRateLimit;
  if (obj.useIsAgeVerificationRateLimited()) {
    const InlineNotice = tmp(8169).InlineNotice;
    const intl = tmp(1113).intl;
    tmp3 = <InlineNotice type="warning" message={intl.string(_modDef3665.ltj4So)} role="status" />;
  }
  return tmp3;
};
