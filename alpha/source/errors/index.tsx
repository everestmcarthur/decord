// Module ID: 5914
// Function ID: 5915
// Name: V6OrEarlierAPIError
// Dependencies: [2, 5064, 5915, 5916, 5917, 5918, 5921, 5922, 5923]

// Module 5914 (V6OrEarlierAPIError)
import errors_V6OrEarlierAPIErrorDefault from "errors/V6OrEarlierAPIError" /* 5064 */;
import APIErrorDefault from "APIError" /* 5915 */;
import BillingErrorDefault from "BillingError" /* 5916 */;
import StripeErrorDefault from "StripeError" /* 5917 */;
import NativeDispatchErrorDefault from "NativeDispatchError" /* 5918 */;
import AppliedGuildBoostErrorDefault from "AppliedGuildBoostError" /* 5921 */;
import ClientOutdatedAcceptGiftErrorDefault from "ClientOutdatedAcceptGiftError" /* 5922 */;
import UploadVoiceDebugLogsError from "UploadVoiceDebugLogsError" /* 5923 */;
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
