// Module ID: 16394
// Function ID: 16395
// Name: NativeRPCImplementation
// Dependencies: [5245, 5268, 1240, 1193, 1233, 5300, 16395, 16455, 16456, 16457, 16459, 16460, 16461, 16463, 16464, 16476, 16477, 16478, 16479, 16481, 16482, 16483, 16484, 7785, 14338, 2]

// Module 16394 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7785 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14338 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16395 */;
import commands_activitiesDefault from "commands/activities" /* 16455 */;
import audioSessionDefault from "audioSession" /* 16456 */;
import authDefault from "auth" /* 16457 */;
import screenCaptureDefault from "screenCapture" /* 16459 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16460 */;
import toastDefault from "toast" /* 16461 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16463 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16464 */;
import voiceSettingsDefault from "voiceSettings" /* 16476 */;
import userPopoutDefault from "userPopout" /* 16477 */;
import unsupportedDefault from "unsupported" /* 16478 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16479 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16482 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16483 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16484 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5268 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5300 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16481 */;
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
const pictureInPictureInteractive = Object.assign(pictureInPictureInteractiveDefault);
const voiceSettings = Object.assign(voiceSettingsDefault);
const userPopout = Object.assign(userPopoutDefault);
const unsupported = Object.assign(unsupportedDefault);
const obj2 = {};
Object.assign(crossPlatformRPCEventHandlersDefault);
const merged13 = Object.assign(discordEnvironmentEvents.createDiscordEnvironmentEvents(true, getNativeDiscordCustomThemeDefault));
const merged14 = Object.assign(screenCaptureEvents.screenCaptureEvents);
const merged15 = Object.assign(voiceSettingsEventHandlers.voiceSettingsEventHandlers);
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
