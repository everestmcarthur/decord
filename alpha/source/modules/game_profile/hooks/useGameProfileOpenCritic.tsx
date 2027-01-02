// Module ID: 9665
// Function ID: 9666
// Name: useGameProfileOpenCritic
// Dependencies: [9666, 1114, 9667, 9668, 9669, 9670, 2]
// Exports: getOpenCriticCircleRatingColor, getOpenCriticTierImage, getOpenCriticTierText

// Module 9665 (useGameProfileOpenCritic)
import intl5 from "intl" /* 1114 */;
import OpenCriticTier from "OpenCriticTier" /* 9666 */;
import _modDef9667 from "module_9667" /* 9667 */;
import _modDef9668 from "module_9668" /* 9668 */;
import _modDef9669 from "module_9669" /* 9669 */;
import _modDef9670 from "module_9670" /* 9670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_profile/hooks/useGameProfileOpenCritic.tsx");

export function getOpenCriticTierText(tier) {
  if (OpenCriticTier.OpenCriticTier.MIGHTY === tier) {
    const intl4 = tmp(1114).intl;
    return intl4.string(intl5.t.aZej2g);
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    const intl3 = tmp(1114).intl;
    return intl3.string(intl5.t.MLxnSg);
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    const intl2 = tmp(1114).intl;
    return intl2.string(intl5.t["3f19KA"]);
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    const intl = tmp(1114).intl;
    return intl.string(intl5.t.jtVgSh);
  }
}
export function getOpenCriticTierImage(tier) {
  if (OpenCriticTier.OpenCriticTier.MIGHTY === tier) {
    return _modDef9667;
  } else if (OpenCriticTier.OpenCriticTier.STRONG === tier) {
    return _modDef9668;
  } else if (OpenCriticTier.OpenCriticTier.FAIR === tier) {
    return _modDef9669;
  } else if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
    return _modDef9670;
  }
}
export function getOpenCriticCircleRatingColor(tier) {
  let foregroundColor = "#fc430a";
  if (OpenCriticTier.OpenCriticTier.MIGHTY !== tier) {
    foregroundColor = "#9e00b4";
    if (OpenCriticTier.OpenCriticTier.STRONG !== tier) {
      foregroundColor = "#4aa1ce";
      if (OpenCriticTier.OpenCriticTier.FAIR !== tier) {
        foregroundColor = "";
        if (OpenCriticTier.OpenCriticTier.WEAK === tier) {
          foregroundColor = "#80b06a";
        }
      }
    }
  }
  return { foregroundColor, backgroundColor: "#2e2e2e" };
}
