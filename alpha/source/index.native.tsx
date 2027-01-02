// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16785, 16, 9, 1245, 16979, 16980, 17, 16982, 20719, 21590, 21592, 21593, 21594, 21595, 21597, 21598, 21599, 21600, 21601, 21602, 21603, 21604, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16979 */;
import installSystrace from "installSystrace" /* 16980 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16785 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f81747 = () => {
  let closure_0 = GenerateInvite(f21650[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21650, arg0);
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
const f21640 = () => BackgroundSync(f21640[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f81747);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21641 = () => TTITestAction(f21641[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f81747);
}
const Disconnect = "Disconnect";
const f21642 = () => Disconnect(f21642[15]);
AppRegistry.registerHeadlessTask("Disconnect", f81747);
const MarkAsRead = "MarkAsRead";
const f21643 = () => MarkAsRead(f21643[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f81747);
const MuteAction = "MuteAction";
const f21644 = () => MuteAction(f21644[17]);
AppRegistry.registerHeadlessTask("MuteAction", f81747);
const ToggleDeafen = "ToggleDeafen";
const f21645 = () => ToggleDeafen(f21645[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f81747);
const ToggleSelfMute = "ToggleSelfMute";
const f21646 = () => ToggleSelfMute(f21646[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f81747);
const DismissCallAction = "DismissCallAction";
const f21647 = () => DismissCallAction(f21647[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f81747);
const DirectReply = "DirectReply";
const f21648 = () => DirectReply(f21648[21]);
AppRegistry.registerHeadlessTask("DirectReply", f81747);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21649 = () => SelectVoiceChannel(f21649[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f81747);
const GenerateInvite = "GenerateInvite";
const f21650 = () => GenerateInvite(f21650[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f81747);
const result = size.fileFinishedImporting("index.native.tsx");
