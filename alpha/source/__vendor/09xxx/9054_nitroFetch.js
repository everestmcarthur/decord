// Module ID: 9054
// Function ID: 9055
// Name: nitroFetch
// Dependencies: [9055, 9056, 9075, 9076, 9073, 9058, 9062, 9057]

// Module 9054 (nitroFetch)
import _mod9056 from "module_9056" /* 9056 */;
import NitroRequest from "NitroRequest" /* 9057 */;
import NitroHeaders from "NitroHeaders" /* 9058 */;
import _mod9062 from "module_9062" /* 9062 */;
import _mod9073 from "module_9073" /* 9073 */;
import prefetch from "prefetch" /* 9075 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9076 */;
import module_9055 from "module_9055" /* 9055 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9056.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9073.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9062.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
