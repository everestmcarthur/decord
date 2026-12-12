// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16147, 16, 9, 1244, 16341, 16342, 17, 16344, 20250, 21105, 21107, 21108, 21109, 21110, 21112, 21113, 21114, 21115, 21116, 21117, 21118, 21119, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16341 */;
import installSystrace from "installSystrace" /* 16342 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16147 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f79834 = () => {
  let closure_0 = GenerateInvite(f21165[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21165, arg0);
};
const polyfillsEnd = TTITracker.default.imports.polyfillsEnd;
polyfillsEnd.record();
const sentryEnd = TTITracker.default.imports.sentryEnd;
sentryEnd.record();
if (isTTITest.isTTITest) {
  installSystrace.installSystrace();
}
const AppRegistry = react_native.AppRegistry;
AppRegistry.registerComponent("Discord", () => require("App").default);
const runnable = AppRegistry.getRunnable("Discord");
AppRegistry.registerRunnable("Discord", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Main", () => {
    closure_2(...closure_0);
  });
});
AppRegistry.registerComponent("Share", () => require("AppShare").default);
const runnable2 = AppRegistry.getRunnable("Share");
AppRegistry.registerRunnable("Share", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Share", () => closure_3(...closure_0));
});
const BackgroundSync = "BackgroundSync";
const f21155 = () => BackgroundSync(f21155[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f79834);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21156 = () => TTITestAction(f21156[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f79834);
}
const Disconnect = "Disconnect";
const f21157 = () => Disconnect(f21157[15]);
AppRegistry.registerHeadlessTask("Disconnect", f79834);
const MarkAsRead = "MarkAsRead";
const f21158 = () => MarkAsRead(f21158[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f79834);
const MuteAction = "MuteAction";
const f21159 = () => MuteAction(f21159[17]);
AppRegistry.registerHeadlessTask("MuteAction", f79834);
const ToggleDeafen = "ToggleDeafen";
const f21160 = () => ToggleDeafen(f21160[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f79834);
const ToggleSelfMute = "ToggleSelfMute";
const f21161 = () => ToggleSelfMute(f21161[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f79834);
const DismissCallAction = "DismissCallAction";
const f21162 = () => DismissCallAction(f21162[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f79834);
const DirectReply = "DirectReply";
const f21163 = () => DirectReply(f21163[21]);
AppRegistry.registerHeadlessTask("DirectReply", f79834);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21164 = () => SelectVoiceChannel(f21164[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f79834);
const GenerateInvite = "GenerateInvite";
const f21165 = () => GenerateInvite(f21165[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f79834);
const result = size.fileFinishedImporting("index.native.tsx");
