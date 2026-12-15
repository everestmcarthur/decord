// Module ID: 5979
// Function ID: 5980
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5126, 5980, 5981, 5982, 5983, 5986, 5987, 5988]

// Module 5979 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5126 */;
import APIErrorDefault from "APIError" /* 5980 */;
import BillingErrorDefault from "BillingError" /* 5981 */;
import StripeErrorDefault from "StripeError" /* 5982 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5983 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5986 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5987 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5988 */;
import size from "module_2" /* 2 */;

const UploadVoiceDebugLogsErrorDefault = UploadVoiceDebugLogsError;

const result = size.fileFinishedImporting("errors/index.tsx");
const UploadVoiceDebugLogsError_export = UploadVoiceDebugLogsErrorDefault;

export const V6OrEarlierAPIError = errors_V6OrEarlierAPIErrorDefault;
export const APIError = APIErrorDefault;
export const BillingError = BillingErrorDefault;
export const StripeError = StripeErrorDefault;
export const NativeDispatchError = NativeDispatchErrorDefault;
export const AppliedGuildBoostError = AppliedGuildBoostErrorDefault;
export const ClientOutdatedAcceptGiftError = ClientOutdatedAcceptGiftErrorDefault;
export { UploadVoiceDebugLogsError_export as UploadVoiceDebugLogsError };
export const UploadErrorCodes = UploadVoiceDebugLogsError.UploadErrorCodes;
