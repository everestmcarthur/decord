// Module ID: 17031
// Function ID: 17032
// Name: crossPlatformRPCCommands
// Dependencies: [1071, 17032, 17033, 17037, 17039, 17040, 17041, 17045, 17046, 17049, 17050, 17051, 17053, 17062, 17063, 17064, 17065, 17066, 17067, 17068, 17075, 17077, 17080, 17081, 17082, 17083, 17084, 17085, 17086, 17087, 17088, 17089, 2]

// Module 17031 (crossPlatformRPCCommands)
import Constants from "Constants" /* 1071 */;
import unavailableCommand from "unavailableCommand" /* 17032 */;
import applicationDefault from "application" /* 17033 */;
import certifiedDevicesDefault from "certifiedDevices" /* 17037 */;
import channelsDefault from "channels" /* 17039 */;
import commands_configDefault from "commands/config" /* 17040 */;
import commands_confirmModalDefault from "commands/confirmModal" /* 17041 */;
import contextDefault from "context" /* 17045 */;
import gameProfileDefault from "gameProfile" /* 17046 */;
import guildsDefault from "guilds" /* 17049 */;
import imagesDefault from "images" /* 17050 */;
import invitesDefault from "invites" /* 17051 */;
import linksDefault from "links" /* 17053 */;
import logsDefault from "logs" /* 17062 */;
import networkingDefault from "networking" /* 17063 */;
import providersDefault from "providers" /* 17064 */;
import relationshipsDefault from "relationships" /* 17065 */;
import setActivityDefault from "setActivity" /* 17066 */;
import setOrientationLockStateDefault from "setOrientationLockState" /* 17067 */;
import merged17Default from "merged17" /* 17068 */;
import subscriptionsDefault from "subscriptions" /* 17075 */;
import commands_userProfileDefault from "commands/userProfile" /* 17077 */;
import usersDefault from "users" /* 17080 */;
import userSettingsDefault from "userSettings" /* 17081 */;
import platformBehaviorsDefault from "platformBehaviors" /* 17082 */;
import soundboardDefault from "soundboard" /* 17083 */;
import commands_conjureDevicePermissionsDefault from "commands/conjureDevicePermissions" /* 17084 */;
import conjureLivePreviewDefault from "conjureLivePreview" /* 17085 */;
import conjureVoiceDefault from "conjureVoice" /* 17086 */;
import activitiesDefault from "activities" /* 17087 */;
import questsDefault from "quests" /* 17088 */;
import voiceChannelChatDefault from "voiceChannelChat" /* 17089 */;
import size from "module_2" /* 2 */;

let CREATE_LOCAL_CLIP;
let END_LOCAL_CLIPS_SESSION;
let GET_LOCAL_CLIPS;
let READ_LOCAL_CLIP_VIDEO;
let REQUEST_LOCAL_CLIPS_ACCESS;
let SAVE_LOCAL_CLIP_EXPORT;
const RPCCommands = Constants.RPCCommands;
const obj = { [GET_LOCAL_CLIPS]: unavailableCommand.unsupportedCommand, [REQUEST_LOCAL_CLIPS_ACCESS]: unavailableCommand.unsupportedCommand, [READ_LOCAL_CLIP_VIDEO]: unavailableCommand.unsupportedCommand, [CREATE_LOCAL_CLIP]: unavailableCommand.unsupportedCommand, [END_LOCAL_CLIPS_SESSION]: unavailableCommand.unsupportedCommand, [SAVE_LOCAL_CLIP_EXPORT]: unavailableCommand.unsupportedCommand };
({ GET_LOCAL_CLIPS, REQUEST_LOCAL_CLIPS_ACCESS, READ_LOCAL_CLIP_VIDEO, CREATE_LOCAL_CLIP, END_LOCAL_CLIPS_SESSION, SAVE_LOCAL_CLIP_EXPORT } = RPCCommands);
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
