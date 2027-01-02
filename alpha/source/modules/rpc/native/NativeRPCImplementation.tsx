// Module ID: 17030
// Function ID: 17031
// Name: NativeRPCImplementation
// Dependencies: [5399, 5422, 1241, 1194, 1234, 5600, 17031, 17091, 17092, 17093, 17095, 17096, 17097, 17099, 17100, 17101, 17102, 17103, 17105, 17106, 17107, 17108, 7960, 14932, 2]

// Module 17030 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7960 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14932 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 17031 */;
import commands_activitiesDefault from "commands/activities" /* 17091 */;
import audioSessionDefault from "audioSession" /* 17092 */;
import authDefault from "auth" /* 17093 */;
import screenCaptureDefault from "screenCapture" /* 17095 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 17096 */;
import toastDefault from "toast" /* 17097 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 17099 */;
import voiceSettingsDefault from "voiceSettings" /* 17100 */;
import userPopoutDefault from "userPopout" /* 17101 */;
import unsupportedDefault from "unsupported" /* 17102 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 17103 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 17106 */;
import screenCaptureEvents from "screenCaptureEvents" /* 17107 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 17108 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5422 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1241 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import StreamerModeStore from "StreamerModeStore" /* 5600 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 17105 */;
import size from "module_2" /* 2 */;

let items;
let items1;
const obj = {};
const merged = Object.assign(crossPlatformRPCCommands.crossPlatformCommands);
const activities = Object.assign(commands_activitiesDefault);
const audioSession = Object.assign(audioSessionDefault);
const auth = Object.assign(authDefault);
const screenCapture = Object.assign(screenCaptureDefault);
const setRunsInBackground = Object.assign(setRunsInBackgroundDefault);
const toast = Object.assign(toastDefault);
const frameRelaunchDeepLink = Object.assign(frameRelaunchDeepLinkDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
const obj2 = {};
Object.assign(crossPlatformRPCEventHandlersDefault);
const merged12 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged13 = Object.assign(screenCaptureEvents.screenCaptureEvents);
const merged14 = Object.assign(voiceSettingsEventHandlers.voiceSettingsEventHandlers);
const obj3 = {
  server: NativeRPCServerDefault,
  commands: obj,
  events: obj2,
  stores: items,
  transports: items1,
  registerTransportsForEmbeddedPlatform() {

  }
};
items = [ThemeStore, AccessibilityStore, UserSettingsProtoStore, ClientThemesBackgroundStore, CustomThemeMobileStore, StreamerModeStore];
items1 = [WebViewPostMessageTransportDefault];
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCImplementation.tsx");

export default obj3;
