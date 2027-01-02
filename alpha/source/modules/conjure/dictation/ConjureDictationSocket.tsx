// Module ID: 11495
// Function ID: 11496
// Name: ConjureDictationSocket
// Dependencies: [5, 8003, 2]

// Module 11495 (ConjureDictationSocket)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c1, c3;

let result = size.fileFinishedImporting("modules/conjure/dictation/ConjureDictationSocket.tsx");
class ConjureDictationSocket {
  constructor(options) {
    const merged = Object.assign({ socket: null, stopped: false, finishing: false, pending: null });
    merged[3] = [];
    merged.options = options;
    return merged;
  }
  open() {
    const self = this;
    return (async (arg0, value) => {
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
              const obj4 = { value: self.connect(), done: false };
              return obj4;
            }
          } else {
            if (1 === tmp4) {
              c2 = 0;
              closure_128_0.end("disconnected");
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
            }
            c3 = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp9) {
          if (0 === c2) {
            c3 = 3;
            throw tmp9;
          } else {
            c1 = 1;
          }
        }
      }
    })();
  }
  connect() {
    let self = this;
    return (async function(arg0, value) {
      let closure_0;
      let obj2;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          let tmp;
          let ticket;
          let baseUrl;
          let uRL;
          let webSocket;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_1 = tmp4;
              tmp = undefined;
              ticket = undefined;
              baseUrl = undefined;
              uRL = undefined;
              webSocket = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: obj2.mintWorkerTicket(self.options.projectId), done: false };
              obj2 = tmp(closure_1[1]);
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            tmp = value;
            ticket = tmp.ticket;
            baseUrl = tmp.baseUrl;
            if (!closure_129_0.stopped) {
              const _URL = URL;
              self = this;
              const self2 = this;
              uRL = new URL("/agent/dictation", baseUrl.replace(/^http/, "ws"));
              const searchParams = uRL.searchParams;
              const result = searchParams.set("ticket", ticket);
              const _WebSocket = WebSocket;
              const self3 = this;
              const self4 = this;
              webSocket = new WebSocket(uRL.toString());
              closure_129_0.socket = webSocket;
              webSocket.onopen = () => {
                const pending = self.pending;
                for (const item10006 of pending) {
                  let sendResult = closure_1_4.send(item10006);
                  continue;
                }
                self.pending = [];
                const obj = self;
                if (self.finishing) {
                  obj.sendFinish();
                }
              };
              webSocket.onmessage = (data) => closure_1_0.handleMessage(data.data);
              webSocket.onclose = () => closure_1_0.end("disconnected");
            }
            c3 = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp25) {
          c3 = 3;
          throw tmp25;
        }
      }
    })();
  }
  send(arg0) {
    const self = this;
    const tmp = this.stopped || self.finishing;
    if (!tmp) {
      const socket = self.socket;
      let readyState;
      if (socket != null) {
        readyState = socket.readyState;
      }
      const _WebSocket = WebSocket;
      if (readyState === WebSocket.OPEN) {
        const socket2 = self.socket;
        socket2.send(arg0);
      } else {
        const pending = self.pending;
        pending.push(arg0);
      }
    }
  }
  finish(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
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
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              value = tmp3;
              const stopped = self.stopped || null != self.finishTimeoutId;
              if (!stopped) {
                const _window = window;
                self.finishTimeoutId = window.setTimeout(() => closure_1_1.end("disconnected"), 20000);
                c1 = 1;
                c2 = 1;
                const obj4 = { value, done: false };
                return obj4;
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_1.finishing = true;
            const socket = closure_128_1.socket;
            let readyState;
            if (socket != null) {
              readyState = socket.readyState;
            }
            const _WebSocket = WebSocket;
            if (readyState === WebSocket.OPEN) {
              closure_128_1.sendFinish();
            }
          }
          c2 = 3;
          return { value: "Icon", done: null };
        } catch (tmp14) {
          c2 = 3;
          throw tmp14;
        }
      }
    })();
  }
  close() {
    this.stopped = true;
    window.clearTimeout(this.finishTimeoutId);
    this.pending = [];
    const socket = this.socket;
    if (socket != null) {
      socket.close();
    }
  }
  sendFinish() {
    const socket = this.socket;
    if (socket != null) {
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "finish" }));
    }
  }
  handleMessage(str) {
    const self = this;
    if (!this.stopped) {
      if (typeof str === "string") {
        const _JSON = JSON;
        const parsed = JSON.parse(str);
        if ("transcript" === parsed.type) {
          const options = self.options;
          options.onText(parsed.text);
        } else if ("end" === parsed.type) {
          self.end(parsed.reason);
        }
      }
    }
  }
  end(arg0) {
    const self = this;
    if (!this.stopped) {
      self.close();
      const options = self.options;
      options.onEnd(arg0);
    }
  }
}
const prototype = ConjureDictationSocket.prototype;

export { ConjureDictationSocket };
