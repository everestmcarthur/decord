// Module ID: 19653
// Function ID: 19654
// Name: conjureBotPreview
// Dependencies: [5553, 2]
// Exports: isCommandsOnlyBotPreview, resolveConjureBotDisplayName, resolveConjureBotPreviewModel

// Module 19653 (conjureBotPreview)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import size from "module_2" /* 2 */;

const re2 = /\s*\(Preview\)$/i;
const result = size.fileFinishedImporting("modules/conjure/preview/conjureBotPreview.tsx");

export const CONJURE_BOT_ICON_SIZE = 160;
export function resolveConjureBotDisplayName(name, name1, intl) {
  let str;
  if (name != null) {
    str = name.trim();
  }
  if (str == null) {
    str = "";
  }
  if (str.length > 0) {
    return str;
  } else {
    let str2;
    if (name1 != null) {
      const str4 = name1.replace(re2, "");
      str2 = str4.trim();
    }
    if (str2 == null) {
      str2 = "";
    }
    let tmp3 = intl;
    if (str2.length > 0) {
      tmp3 = str2;
    }
    return tmp3;
  }
}
export function resolveConjureBotPreviewModel(previewBot, stateFromStores) {
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  if (prop == null) {
    prop = [];
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let hasBotSurface;
  if (previewBot != null) {
    hasBotSurface = previewBot.hasBotSurface;
  }
  if (hasBotSurface == null) {
    const hasItem = 0 === prop.length || prop.includes(ConjureProjectTypes.ConjureSupportedSurface.BOT);
    hasBotSurface = hasItem;
  }
  let commands;
  if (previewBot != null) {
    commands = previewBot.commands;
  }
  if (commands == null) {
    commands = [];
  }
  const found = commands.filter((type) => 1 === type.type);
  const found1 = found.filter((dmCapable) => dmCapable.dmCapable);
  const found2 = commands.filter((type) => 2 === type.type || 3 === type.type);
  let str = "dm_chat";
  if (!hasBotSurface) {
    let str2 = "overview";
    if (found1.length > 0) {
      str2 = "dm_commands";
    }
    str = str2;
  }
  return { mode: str, isPersonal: "user" === install_scope, hasBotSurface, hasCapabilities: found.length > 0 || found2.length > 0, slashCommands: found, contextMenuCommands: found2, hasLiveDmPane: "overview" !== str };
}
export function isCommandsOnlyBotPreview(previewBot, stateFromStores) {
  if (null != previewBot) {
    return !previewBot.hasBotSurface && previewBot.commands.length > 0;
  } else {
    let prop;
    if (stateFromStores != null) {
      prop = stateFromStores.preview_supported_surfaces;
    }
    if (prop == null) {
      prop = [];
    }
    let hasItem = prop.includes(ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS);
    const tmp2 = require;
    if (hasItem) {
      hasItem = !prop.includes(tmp2(5553).ConjureSupportedSurface.BOT);
    }
    return hasItem;
  }
}
