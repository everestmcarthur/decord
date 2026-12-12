// Module ID: 9053
// Function ID: 9054
// Dependencies: [9054, 9058, 9062, 9057, 9077, 9070, 9079, 9068, 9069, 9080]

// Module 9053
import nitroFetch from "nitroFetch" /* 9054 */;
import NitroRequest from "NitroRequest" /* 9057 */;
import NitroHeaders from "NitroHeaders" /* 9058 */;
import _mod9062 from "module_9062" /* 9062 */;
import NetworkInspector from "NetworkInspector" /* 9068 */;
import generateCurl from "generateCurl" /* 9069 */;
import hybridObject from "hybridObject" /* 9070 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9077 */;
import _mod9079 from "module_9079" /* 9079 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9080 */;

const NetworkInspector_export = NetworkInspector.NetworkInspector;
const generateCurl_export = generateCurl.generateCurl;

export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = NitroHeaders.NitroHeaders;
export const Response = _mod9062.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9079.registerTokenRefresh;
export const clearTokenRefresh = _mod9079.clearTokenRefresh;
export const callRefreshEndpoint = _mod9079.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9079.getStoredTokenRefreshConfig;
export const getNestedField = _mod9079.getNestedField;
export const applyTemplate = _mod9079.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
