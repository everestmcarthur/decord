// Module ID: 9124
// Function ID: 9125
// Dependencies: [9125, 9129, 9133, 9128, 9148, 9141, 9150, 9139, 9140, 9151]

// Module 9124
import nitroFetch from "nitroFetch" /* 9125 */;
import NitroRequest from "NitroRequest" /* 9128 */;
import NitroHeaders from "NitroHeaders" /* 9129 */;
import _mod9133 from "module_9133" /* 9133 */;
import NetworkInspector from "NetworkInspector" /* 9139 */;
import generateCurl from "generateCurl" /* 9140 */;
import hybridObject from "hybridObject" /* 9141 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9148 */;
import _mod9150 from "module_9150" /* 9150 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9151 */;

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
export const Response = _mod9133.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9150.registerTokenRefresh;
export const clearTokenRefresh = _mod9150.clearTokenRefresh;
export const callRefreshEndpoint = _mod9150.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9150.getStoredTokenRefreshConfig;
export const getNestedField = _mod9150.getNestedField;
export const applyTemplate = _mod9150.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
