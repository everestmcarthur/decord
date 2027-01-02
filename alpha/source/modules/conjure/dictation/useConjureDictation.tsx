// Module ID: 11492
// Function ID: 11493
// Name: useConjureDictation
// Dependencies: [5, 32, 19, 1392, 6748, 11493, 1114, 4499, 504, 11494, 11495, 8070, 6755, 2]
// Exports: useConjureDictation

// Module 11492 (useConjureDictation)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6748 */;
import ConjurePlatformUtilsDefault from "ConjurePlatformUtils" /* 8070 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 11493 */;
import size from "module_2" /* 2 */;

let c1, c3;

let c9;
let metroImportAll;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
({ VOICE_RECORDING_MIN_DB: metroImportAll, WAVEFORM_WAVE_MAX_VALUE: c9 } = VoiceMessageConstants);
const result = size.fileFinishedImporting("modules/conjure/dictation/useConjureDictation.tsx");

export function useConjureDictation(beginInsertion) {
  let closure_3;
  let phase;
  let ref;
  let ref2;
  beginInsertion = beginInsertion.beginInsertion;
  const projectId = beginInsertion.projectId;
  const visible = beginInsertion.visible;
  closure_3 = undefined;
  react = undefined;
  let callback1;
  let obj = beginInsertion(visible[8]);
  const items = [callback1];
  let enabled = obj.useStateFromStores(items, () => {
    const currentUser = callback1.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    return true === isStaffResult;
  });
  let obj2 = beginInsertion(visible[9]);
  const canOpenConjureMicrophone = obj2.useCanOpenConjureMicrophone();
  [phase, closure_3] = react.useState("idle");
  _slicedToArray = react.useRef(null);
  react = react.useRef([]);
  const getLevels = react.useCallback(() => ref2.current, []);
  callback1 = react.useCallback(() => {
    const current = ref.current;
    ref.current = null;
    if (current != null) {
      const closeMicrophone = current.closeMicrophone;
      if (closeMicrophone != null) {
        closeMicrophone();
      }
    }
    if (current != null) {
      const socket = current.socket;
      socket.close();
    }
    return current;
  }, []);
  const items1 = [callback1];
  const cancel = react.useCallback(() => {
    const obj = callback1();
    if (null != obj) {
      closure_3("idle");
      obj.write("");
    }
  }, items1);
  const items2 = [cancel];
  const _confirm = react.useCallback(() => {
    const current = ref.current;
    if (null != current) {
      if (null != current.closeMicrophone) {
        closure_3("finishing");
        const socket = current.socket;
        socket.finish(current.closeMicrophone());
      } else {
        cancel();
      }
    }
  }, items2);
  const items3 = [beginInsertion, projectId, callback1, _confirm];
  const items4 = [projectId, callback1];
  const start = react.useCallback(function() {
    let conjureDictationSocket;
    let tmp;
    function listen() {
      return obj(...arguments);
    }
    function stop(text) {
      if (ref.current === obj) {
        callback1();
        closure_3("idle");
        if (null != text) {
          obj = ConjurePlatformUtilsDefault;
          const obj2 = { text };
          obj.showToast(obj2);
        }
      }
    }
    let obj = function _listen() {
      obj = _asyncToGenerator(async (arg0, value) => {
        function connect() {
          return closure_1_3(...arguments);
        }
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "Icon", done: null };
          }
        } else {
          let c2;
          try {
            c3 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_0 = tmp;
                c2 = 1;
                c1 = 2;
                c3 = 1;
                const obj4 = { value: connect(), done: false };
                return obj4;
              }
            } else {
              if (1 === tmp4) {
                c2 = 0;
                const intl = closure_2_0(closure_2_2[6]).intl;
                closure_128_1(intl.string(stop(closure_2_2[7]).pACKDR));
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c3 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c2 = 0;
              }
              c3 = 3;
              return { value: "Icon", done: null };
            }
          } catch (tmp11) {
            if (0 === c2) {
              c3 = 3;
              throw tmp11;
            } else {
              c1 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    obj = function _connect() {
      let constants;
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj4;
        let obj7;
        let tmp3;
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "Icon", done: null };
          }
        } else {
          try {
            let closeMicrophone;
            let num = 2;
            c3 = 2;
            let num2 = 0;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_1 = tmp4;
                closeMicrophone = undefined;
                c2 = 1;
                c3 = 1;
                const obj5 = { value: obj7.requestPermission(constants.AUDIO), done: false };
                obj7 = stop(closure_2_2[12]);
                return obj5;
              }
            } else {
              if (1 === c2) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj6 = { value, done: true };
                  return obj6;
                } else if (value) {
                  if (ref.current === closure_129_0) {
                    c2 = 2;
                    c3 = 1;
                    const obj8 = {
                      value: obj4.openConjureMicrophone((arg0) => {
                                    function levelOf(arg0) {
                                      const int16Array = new Int16Array(arg0);
                                      let num = 0;
                                      const tmp = int16Array[Symbol.iterator]();
                                      while (tmp !== undefined) {
                                        num = num + (tmp2 / 32768) ** 2;
                                        continue;
                                      }
                                      return closure_1_9 * Math.max(0, 1 - 10 * Math.log10(num / int16Array.length) / closure_1_8);
                                    }
                                    const current = ref2.current;
                                    current.push(levelOf(arg0));
                                    socket = socket.socket;
                                    socket.send(arg0);
                                  }, closure_1_8),
                      done: false
                    };
                    obj4 = closure_2_0(closure_2_2[9]);
                    return obj8;
                  }
                } else {
                  closure_129_1(null);
                }
              } else if (2 === c2) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj9 = { value, done: true };
                  return obj9;
                } else {
                  closeMicrophone = value;
                  if (ref.current === closure_129_0) {
                    closure_129_0.closeMicrophone = closeMicrophone;
                    let socket = closure_129_0.socket;
                    c2 = 3;
                    c3 = 1;
                    const obj10 = { value: socket.open(), done: false };
                    return obj10;
                  } else {
                    closeMicrophone();
                  }
                }
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                obj = { value, done: true };
                return obj;
              }
              c3 = 3;
              return { value: "Icon", done: null };
            }
          } catch (tmp26) {
            c3 = 3;
            throw tmp26;
          }
        }
      });
      return obj(...arguments);
    };
    if (null == ref.current) {
      const tmp2 = closure_5;
      closure_5.current = [];
      let tmp3 = obj;
      const tmp4 = obj();
      obj = { write: tmp4, closeMicrophone: null, socket: conjureDictationSocket };
      let obj2 = {
        projectId: stop,
        onText: tmp4,
        onEnd: function end(arg0) {
            let stringResult = null;
            if ("finished" !== arg0) {
              if ("silence" === arg0) {
                const intl4 = intl5.intl;
                stringResult = intl4.string(_modDef4499["2GdJa/"]);
              } else if ("max_length" === arg0) {
                const intl3 = intl5.intl;
                stringResult = intl3.string(_modDef4499["+EEe/G"]);
              } else if ("ai_limit" === arg0) {
                const intl2 = intl5.intl;
                stringResult = intl2.string(_modDef4499.Z0hyNL);
              } else {
                const intl = intl5.intl;
                stringResult = intl.string(_modDef4499.RD6OfA);
              }
            }
            if (ref.current === obj) {
              callback1();
              closure_3("idle");
              if (null != stringResult) {
                obj = ConjurePlatformUtilsDefault;
                const obj2 = { text: stringResult };
                obj.showToast(obj2);
              }
            }
          }
      };
      const self = this;
      const self2 = this;
      conjureDictationSocket = new beginInsertion(visible[10]).ConjureDictationSocket(obj2);
      tmp.current = obj;
      const tmp11 = obj;
      obj("listening");
      listen();
    }
  }, items3);
  const layoutEffect = react.useLayoutEffect(() => () => {
    if (null != callback1()) {
      closure_1_3("idle");
    }
  }, items4);
  const items5 = [visible, _confirm];
  const effect = react.useEffect(() => {
    let tmp;
    if (visible) {
      tmp = _confirm;
    }
    return tmp;
  }, items5);
  if (enabled) {
    enabled = canOpenConjureMicrophone;
  }
  return { enabled, phase, getLevels, start, confirm: _confirm, cancel };
}
