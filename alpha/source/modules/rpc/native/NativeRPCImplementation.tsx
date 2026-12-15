// Module ID: 16492
// Function ID: 16493
// Name: NativeRPCImplementation
// Dependencies: [5308, 5331, 1240, 1193, 1233, 5363, 16493, 16553, 16554, 16555, 16557, 16558, 16559, 16561, 16562, 16574, 16575, 16576, 16577, 16579, 16580, 16581, 16582, 7850, 14428, 2]

// Module 16492 (NativeRPCImplementation)
import NativeRPCServerDefault from "NativeRPCServer" /* 7850 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14428 */;
import crossPlatformRPCCommands from "crossPlatformRPCCommands" /* 16493 */;
import commands_activitiesDefault from "commands/activities" /* 16553 */;
import audioSessionDefault from "audioSession" /* 16554 */;
import authDefault from "auth" /* 16555 */;
import screenCaptureDefault from "screenCapture" /* 16557 */;
import setRunsInBackgroundDefault from "setRunsInBackground" /* 16558 */;
import toastDefault from "toast" /* 16559 */;
import frameRelaunchDeepLinkDefault from "frameRelaunchDeepLink" /* 16561 */;
import pictureInPictureInteractiveDefault from "pictureInPictureInteractive" /* 16562 */;
import voiceSettingsDefault from "voiceSettings" /* 16574 */;
import userPopoutDefault from "userPopout" /* 16575 */;
import unsupportedDefault from "unsupported" /* 16576 */;
import crossPlatformRPCEventHandlersDefault from "crossPlatformRPCEventHandlers" /* 16577 */;
import getNativeDiscordCustomThemeDefault from "getNativeDiscordCustomTheme" /* 16580 */;
import screenCaptureEvents from "screenCaptureEvents" /* 16581 */;
import voiceSettingsEventHandlers from "voiceSettingsEventHandlers" /* 16582 */;
import AccessibilityStore from "AccessibilityStore" /* 5308 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5331 */;
import CustomThemeMobileStore from "CustomThemeMobileStore" /* 1240 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import StreamerModeStore from "StreamerModeStore" /* 5363 */;
import discordEnvironmentEvents from "discordEnvironmentEvents" /* 16579 */;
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
