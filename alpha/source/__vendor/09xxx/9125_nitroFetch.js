// Module ID: 9125
// Function ID: 9126
// Name: nitroFetch
// Dependencies: [9126, 9127, 9146, 9147, 9144, 9129, 9133, 9128]

// Module 9125 (nitroFetch)
import _mod9127 from "module_9127" /* 9127 */;
import NitroRequest from "NitroRequest" /* 9128 */;
import NitroHeaders from "NitroHeaders" /* 9129 */;
import _mod9133 from "module_9133" /* 9133 */;
import _mod9144 from "module_9144" /* 9144 */;
import prefetch from "prefetch" /* 9146 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9147 */;
import module_9126 from "module_9126" /* 9126 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9127.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9144.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9133.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
