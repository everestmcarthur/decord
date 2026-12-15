// Module ID: 11870
// Function ID: 11871
// Name: PinotLazy
// Dependencies: [2, 11871, 11873, 11881, 11891, 11893]

// Module 11870 (PinotLazy)
import useIsPinotChannelLabelVisible from "useIsPinotChannelLabelVisible" /* 11871 */;
import usePinotMemberNotice from "usePinotMemberNotice" /* 11873 */;
import PinotChannelLabel from "PinotChannelLabel" /* 11881 */;
import PinotMemberNoticeBar from "PinotMemberNoticeBar" /* 11891 */;
import PinotMemberNoticeHeaderArrow from "PinotMemberNoticeHeaderArrow" /* 11893 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/pinot/native/PinotLazy.tsx");
const useIsPinotChannelLabelVisible_export = useIsPinotChannelLabelVisible.useIsPinotChannelLabelVisible;
const usePinotMemberNotice_export = usePinotMemberNotice.usePinotMemberNotice;
const PinotChannelLabel_export = PinotChannelLabel.PinotChannelLabel;
const PinotMemberNoticeBar_export = PinotMemberNoticeBar.PinotMemberNoticeBar;
const PinotMemberNoticeHeaderArrow_export = PinotMemberNoticeHeaderArrow.PinotMemberNoticeHeaderArrow;

export { useIsPinotChannelLabelVisible_export as useIsPinotChannelLabelVisible };
export { usePinotMemberNotice_export as usePinotMemberNotice };
export const getPinotChannelLabelText = PinotChannelLabel.getPinotChannelLabelText;
export { PinotChannelLabel_export as PinotChannelLabel };
export { PinotMemberNoticeBar_export as PinotMemberNoticeBar };
export { PinotMemberNoticeHeaderArrow_export as PinotMemberNoticeHeaderArrow };
