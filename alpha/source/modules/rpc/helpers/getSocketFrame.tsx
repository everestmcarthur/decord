// Module ID: 7848
// Function ID: 7849
// Name: getSocketFrame
// Dependencies: [5497, 7849, 2]
// Exports: default

// Module 7848 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7849 */;
import FramesStore from "FramesStore" /* 5497 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
