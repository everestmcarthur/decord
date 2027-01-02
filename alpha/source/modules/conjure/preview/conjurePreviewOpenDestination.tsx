// Module ID: 19674
// Function ID: 19675
// Name: conjurePreviewOpenDestination
// Dependencies: [19, 2174, 5250, 5330, 5340, 1392, 8065, 8006, 1071, 6023, 11162, 11075, 5554, 5581, 504, 19653, 2]
// Exports: useConjurePreviewOpenDestination

// Module 19674 (conjurePreviewOpenDestination)
import useIsConjureProjectLiveDefault from "useIsConjureProjectLive" /* 11075 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 11162 */;
import conjureBotPreview from "conjureBotPreview" /* 19653 */;
import react from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8065 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_1, dependencyMap, importDefault;

let closure_12;
let unpackModuleId;
({ ChannelTypes: unpackModuleId, Permissions: closure_12 } = Constants);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewOpenDestination.tsx");

export function useConjurePreviewOpenDestination(stateFromStores, memo2) {
  let stateFromStores1;
  _require = stateFromStores;
  let tmp = dependencyMap;
  let tmp2 = useIsConjureProjectLiveDefault(stateFromStores);
  importDefault = tmp2;
  let tmp3 = _require;
  let obj = require("conjureServerProject");
  const result = obj.conjureServerProjectGuildId(stateFromStores);
  dependencyMap = result;
  let application_id;
  if (stateFromStores != null) {
    application_id = stateFromStores.application_id;
  }
  if (application_id == null) {
    application_id = null;
  }
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  let mode;
  if (memo2 != null) {
    mode = memo2.mode;
  }
  let tmp8 = null;
  if ("frame" === mode) {
    tmp8 = null;
    if (memo2.surface === tmp3(5581).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp8 = memo2;
    }
  }
  let closure_5 = tmp9;
  let mode1;
  if (memo2 != null) {
    mode1 = memo2.mode;
  }
  let closure_6 = tmp11;
  let id1;
  if (tmp8 != null) {
    const view = tmp8.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    id1 = null;
  }
  let appChannel;
  if (tmp8 != null) {
    appChannel = tmp8.appChannel;
  }
  if (appChannel == null) {
    appChannel = null;
  }
  const items = [closure_5, closure_6, appChannel, id1, stateFromStores1];
  const items1 = [tmp2, tmp9, result, application_id, id, id1, appChannel];
  const tmp3Result = tmp3(504);
  stateFromStores = tmp3Result.useStateFromStores(items, () => {
    let constants;
    let constants2;
    let tmp3;
    const tmp = closure_1;
    if (tmp) {
      const tmp2 = closure_5;
      if (tmp2) {
        if (null != dependencyMap) {
          if (null != application_id) {
            if (null != id) {
              let id2;
              const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp18);
              let appChannels;
              if (publishStatus != null) {
                const views = publishStatus.views;
                if (views != null) {
                  appChannels = views.mounts.appChannels;
                }
              }
              if (appChannels == null) {
                appChannels = [];
              }
              let closure_0 = tmp17;
              closure_1 = id1;
              const _Object = Object;
              const values = Object.values(ChannelStore.getMutableGuildChannelsForGuild(tmp3));
              const found = values.filter((type) => {
                const canResult = type.type === constants.GUILD_APP && type.application_id === closure_0 && closure_2_6.can(constants2.VIEW_CHANNEL, type);
                return canResult;
              });
              const sorted = found.sort((position, position2) => position.position - position2.position);
              if (null != id1) {
                let closure_2 = appChannels.filter((view) => view.view === closure_1);
                const found1 = sorted.find((item) => {
                  closure_0 = item;
                  return closure_2.some((id) => {
                    let tmp3 = id.id === id.id;
                    if (!tmp3) {
                      const obj = closure_2_0(closure_2_2[9]);
                      const channelName = obj.computeChannelName(tmp2, closure_2_8, closure_2_7);
                      tmp3 = channelName === closure_2_1(closure_2_2[10])(tmp);
                    }
                    return tmp3;
                  });
                });
                id = undefined;
                if (found1 != null) {
                  id = found1.id;
                }
                if (id == null) {
                  id = null;
                }
                id2 = id;
              } else if (null != appChannel) {
                let closure_3 = conjureAppChannelNameDefault(tmp6);
                const found2 = sorted.find((item) => {
                  const obj = stateFromStores(closure_2_2[9]);
                  return obj.computeChannelName(item, appChannel, id1) === closure_3;
                });
                id1 = undefined;
                if (found2 != null) {
                  id1 = found2.id;
                }
                if (id1 == null) {
                  id1 = null;
                }
                id2 = id1;
              } else {
                const first = sorted[0];
                id2 = undefined;
                if (first != null) {
                  id2 = first.id;
                }
                if (id2 == null) {
                  id2 = null;
                }
              }
              return id2;
            }
          }
        }
      }
    }
    return null;
  }, items1);
  const items2 = [stateFromStores1, stateFromStores];
  const items3 = [id];
  const tmp3Result3 = tmp3(504);
  stateFromStores1 = tmp3Result3.useStateFromStores(items2, () => {
    let tmp2 = null;
    if (null != id) {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
      let previewBot;
      if (publishStatus != null) {
        previewBot = publishStatus.previewBot;
      }
      if (previewBot == null) {
        const publishStatus1 = ConjureLastPublishStatusStore.getPublishStatus(tmp);
        let previewBot1;
        if (publishStatus1 != null) {
          previewBot1 = publishStatus1.previewBot;
        }
        previewBot = previewBot1;
      }
      if (previewBot == null) {
        previewBot = null;
      }
      tmp2 = previewBot;
    }
    return tmp2;
  }, items3);
  const items4 = [id];
  const items5 = [tmp2, tmp11, application_id];
  const tmp3Result4 = tmp3(504);
  const stateFromStores2 = tmp3Result4.useStateFromStores(items4, () => {
    let tmp = null;
    if (closure_1) {
      tmp = null;
      if (closure_6) {
        tmp = null;
        if (null != application_id) {
          const application = ApplicationStore.getApplication(tmp3);
          id = undefined;
          if (application != null) {
            const bot = application.bot;
            if (bot != null) {
              id = bot.id;
            }
          }
          if (id == null) {
            id = tmp3;
          }
          tmp = id;
        }
      }
    }
    return tmp;
  }, items5);
  const items6 = [tmp11, stateFromStores1, stateFromStores];
  const memo = application_id.useMemo(() => {
    let conjureBotPreviewModel = null;
    if (closure_6) {
      const obj = conjureBotPreview;
      conjureBotPreviewModel = obj.resolveConjureBotPreviewModel(stateFromStores1, stateFromStores);
    }
    return conjureBotPreviewModel;
  }, items6);
  let mode2;
  const obj5 = application_id;
  if (memo2 != null) {
    mode2 = memo2.mode;
  }
  let closure_13 = tmp19;
  const items7 = [tmp2, tmp19, result, stateFromStores, tmp11, stateFromStores2, memo];
  return obj5.useMemo(() => {
    let tmp = null;
    if (closure_1) {
      let obj2;
      const tmp2 = closure_13;
      if (tmp2) {
        obj2 = { type: "profile" };
      } else {
        if (null != dependencyMap) {
          if (null != stateFromStores) {
            obj2 = { type: "app_channel", guildId: tmp3, channelId: tmp4 };
            const obj4 = { type: "app_channel", guildId: tmp3, channelId: tmp4 };
          }
        }
        obj2 = null;
        if (closure_6) {
          obj2 = null;
          if (null != stateFromStores2) {
            let hasLiveDmPane;
            if (memo != null) {
              hasLiveDmPane = memo.hasLiveDmPane;
            }
            obj2 = null;
            if (true === hasLiveDmPane) {
              obj2 = { type: "bot_dm", botUserId: tmp7 };
              const obj = { type: "bot_dm", botUserId: tmp7 };
            }
          }
        }
      }
      tmp = obj2;
    }
    return tmp;
  }, items7);
}
