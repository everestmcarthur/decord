// Module ID: 16395
// Function ID: 16396
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 16396, 16397, 16401, 16403, 16404, 16405, 16409, 16410, 16413, 16414, 16415, 16417, 16426, 16427, 16428, 16429, 16430, 16431, 16432, 16439, 16441, 16444, 16445, 16446, 16447, 16448, 16449, 16450, 16451, 16452, 16453, 2]

// Module 16395 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 16396 */;
import applicationDefault from "application" /* 16397 */;
import certifiedDevicesDefault from "certifiedDevices" /* 16401 */;
import channelsDefault from "channels" /* 16403 */;
import commands_configDefault from "commands/config" /* 16404 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 16405 */;
import contextDefault from "context" /* 16409 */;
import gameProfileDefault from "gameProfile" /* 16410 */;
import guildsDefault from "guilds" /* 16413 */;
import imagesDefault from "images" /* 16414 */;
import invitesDefault from "invites" /* 16415 */;
import linksDefault from "links" /* 16417 */;
import logsDefault from "logs" /* 16426 */;
import networkingDefault from "networking" /* 16427 */;
import providersDefault from "providers" /* 16428 */;
import relationshipsDefault from "relationships" /* 16429 */;
import setActivityDefault from "setActivity" /* 16430 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 16431 */;
import merged17Default from "merged17" /* 16432 */;
import subscriptionsDefault from "subscriptions" /* 16439 */;
import commands_userProfileDefault from "commands/userProfile" /* 16441 */;
import usersDefault from "users" /* 16444 */;
import userSettingsDefault from "userSettings" /* 16445 */;
import platformBehaviorsDefault from "platformBehaviors" /* 16446 */;
import soundboardDefault from "soundboard" /* 16447 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 16448 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 16449 */;
import conjureVoiceDefault from "conjureVoice" /* 16450 */;
import activitiesDefault from "activities" /* 16451 */;
import questsDefault from "quests" /* 16452 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 16453 */;
import size from "module_2" /* 2 */;

let CREATE_LOCAL_CLIP;
let END_LOCAL_CLIPS_SESSION;
let GET_LOCAL_CLIPS;
let READ_LOCAL_CLIP_VIDEO;
let REQUEST_LOCAL_CLIPS_ACCESS;
const RPCCommands = Constants.RPCCommands;
const obj = { [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand, [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand, [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand, [CREATE_LOCAL_CLIP]: unavailableCommand.unsupportedCommand, [END_LOCAL_CLIPS_SESSION]: unavailableCommand.unsupportedCommand };
({ GET_LOCAL_CLIPS, REQUEST_LOCAL_CLIPS_ACCESS, READ_LOCAL_CLIP_VIDEO, CREATE_LOCAL_CLIP, END_LOCAL_CLIPS_SESSION } = RPCCommands);
const application = Object.assign(applicationDefault);
const certifiedDevices = Object.assign(certifiedDevicesDefault);
const channels = Object.assign(channelsDefault);
const config = Object.assign(commands_configDefault);
const confirmModal = Object.assign(commands_confirmModalDefault);
const context = Object.assign(contextDefault);
const gameProfile = Object.assign(gameProfileDefault);
const guilds = Object.assign(guildsDefault);
const images = Object.assign(imagesDefault);
const invites = Object.assign(invitesDefault);
const links = Object.assign(linksDefault);
const logs = Object.assign(logsDefault);
const networking = Object.assign(networkingDefault);
const providers = Object.assign(providersDefault);
const relationships = Object.assign(relationshipsDefault);
const setActivity = Object.assign(setActivityDefault);
const setOrientationLockState = Object.assign(setOrientationLockStateDefault);
const merged17 = Object.assign(merged17Default);
const subscriptions = Object.assign(subscriptionsDefault);
const userProfile = Object.assign(commands_userProfileDefault);
const users = Object.assign(usersDefault);
const userSettings = Object.assign(userSettingsDefault);
const platformBehaviors = Object.assign(platformBehaviorsDefault);
const soundboard = Object.assign(soundboardDefault);
const conjureDevicePermissions = Object.assign(commands_conjureDevicePermissionsDefault);
const conjureLivePreview = Object.assign(conjureLivePreviewDefault);
const conjureVoice = Object.assign(conjureVoiceDefault);
const activities = Object.assign(activitiesDefault);
const quests = Object.assign(questsDefault);
const voiceChannelChat = Object.assign(voiceChannelChatDefault);
const result = size.fileFinishedImporting("modules/rpc/server/commands/crossPlatformRPCCommands.tsx");

export const crossPlatformCommands = obj;
