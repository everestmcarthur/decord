// Module ID: 16320
// Function ID: 16321
// Dependencies: [16321, 16325, 16328]

// Module 16320
import _mod16321 from "module_16321" /* 16321 */;
import _mod16325 from "module_16325" /* 16325 */;
import _mod16328 from "module_16328" /* 16328 */;

const obj = {};
const _URL = _mod16321.URL;
_URL.install(obj);
const _URLSearchParams = _mod16321.URLSearchParams;
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);

export const parseURL = _mod16325.parseURL;
export const basicURLParse = _mod16325.basicURLParse;
export const serializeURL = _mod16325.serializeURL;
export const serializeHost = _mod16325.serializeHost;
export const serializeInteger = _mod16325.serializeInteger;
export const serializeURLOrigin = _mod16325.serializeURLOrigin;
export const setTheUsername = _mod16325.setTheUsername;
export const setThePassword = _mod16325.setThePassword;
export const cannotHaveAUsernamePasswordPort = _mod16325.cannotHaveAUsernamePasswordPort;
export const percentDecode = _mod16328.percentDecode;
