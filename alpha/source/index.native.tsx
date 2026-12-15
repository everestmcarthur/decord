// Module ID: 0
// Function ID: 1
// Name: Discord
// Dependencies: [1, 15, 16245, 16, 9, 1244, 16439, 16440, 17, 16442, 20398, 21275, 21277, 21278, 21279, 21280, 21282, 21283, 21284, 21285, 21286, 21287, 21288, 21289, 2]

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 16439 */;
import installSystrace from "installSystrace" /* 16440 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 16245 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1244 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f80325 = () => {
  let closure_0 = GenerateInvite(f21335[12]).default;
  return (arg0) => closure_0(GenerateInvite, f21335, arg0);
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
const f21325 = () => BackgroundSync(f21325[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f80325);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f21326 = () => TTITestAction(f21326[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f80325);
}
const Disconnect = "Disconnect";
const f21327 = () => Disconnect(f21327[15]);
AppRegistry.registerHeadlessTask("Disconnect", f80325);
const MarkAsRead = "MarkAsRead";
const f21328 = () => MarkAsRead(f21328[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f80325);
const MuteAction = "MuteAction";
const f21329 = () => MuteAction(f21329[17]);
AppRegistry.registerHeadlessTask("MuteAction", f80325);
const ToggleDeafen = "ToggleDeafen";
const f21330 = () => ToggleDeafen(f21330[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f80325);
const ToggleSelfMute = "ToggleSelfMute";
const f21331 = () => ToggleSelfMute(f21331[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f80325);
const DismissCallAction = "DismissCallAction";
const f21332 = () => DismissCallAction(f21332[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f80325);
const DirectReply = "DirectReply";
const f21333 = () => DirectReply(f21333[21]);
AppRegistry.registerHeadlessTask("DirectReply", f80325);
const SelectVoiceChannel = "SelectVoiceChannel";
const f21334 = () => SelectVoiceChannel(f21334[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f80325);
const GenerateInvite = "GenerateInvite";
const f21335 = () => GenerateInvite(f21335[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f80325);
const result = size.fileFinishedImporting("index.native.tsx");
