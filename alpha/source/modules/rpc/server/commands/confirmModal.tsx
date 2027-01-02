// Module ID: 17041
// Function ID: 17042
// Name: commands/confirmModal
// Dependencies: [6084, 1071, 17042, 17025, 12314, 17043, 17044, 2]

// Module 17041 (commands/confirmModal)
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 6084 */;
import _asyncToGeneratorDefault from "_asyncToGenerator" /* 17042 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 17025 */;
import size from "module_2" /* 2 */;

let c1, dependencyMap;

const RPC_EMBEDDED_APP_SCOPE = Constants2.RPC_EMBEDDED_APP_SCOPE;
const RPCCommands = Constants.RPCCommands;
let closure_2 = _asyncToGeneratorDefault({ cooldownMs: 0 });
let obj = {};
const SHOW_CONFIRM_MODAL = RPCCommands.SHOW_CONFIRM_MODAL;
let obj2 = {
  scope: RPC_EMBEDDED_APP_SCOPE,
  handler(arg0) {
    let _undefined;
    let args;
    let c5;
    let cancelText;
    let closure_3;
    let closure_4;
    let confirmText;
    let frame;
    let iframeId;
    let socket;
    let title;
    ({ socket, args } = arg0);
    let type = args.type;
    ({ title: dependencyMap, body: closure_2, confirm_text: closure_3, cancel_text: closure_4 } = args);
    c5 = undefined;
    let c6;
    let obj = type(12314);
    const result = obj.validateEmbeddedAppFeedbackFrame(socket);
    ({ iframeId: c5, frame } = result);
    let obj2 = type(17043);
    if (obj2.isEmbeddedAppFrameVisible(frame)) {
      let promise;
      let tmp2 = body;
      const tryAcquireResult = body.tryAcquire(socket);
      c6 = tryAcquireResult;
      if (null == tryAcquireResult) {
        promise = "confirm" === type ? { confirmed: false } : { acknowledged: false };
      } else {
        let tmp5 = globalThis;
        const self = this;
        const self2 = this;
        promise = new Promise((fn) => {
          type = fn;
          dependencyMap = false;
          let obj = type(dependencyMap[6]);
          let obj2 = {
            iframeId,
            type,
            title: dependencyMap,
            body,
            confirmText,
            cancelText,
            onSettle: function settle(confirmed) {
              const tmp = c1;
              if (!tmp) {
                let obj;
                c1 = true;
                c6();
                const tmp5 = fn;
                if ("confirm" === type) {
                  obj = { confirmed };
                  const obj2 = { confirmed };
                } else {
                  obj = { acknowledged: confirmed };
                }
                tmp5(obj);
              }
            }
          };
          let tmp = type;
          if (!obj.openFrameConfirmModal(obj2)) {
            const tmp2 = dependencyMap;
            if (!tmp2) {
              dependencyMap = true;
              _undefined();
              let tmp5 = fn("confirm" === tmp ? { confirmed: false } : { acknowledged: false });
            }
          }
        });
      }
      return promise;
    } else {
      const str = "confirm";
      return "confirm" === type ? { confirmed: false } : { acknowledged: false };
    }
  }
};
obj[SHOW_CONFIRM_MODAL] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHOW_CONFIRM_MODAL, obj2);
let result = size.fileFinishedImporting("modules/rpc/server/commands/confirmModal.tsx");

export default obj;
