// Module ID: 14191
// Function ID: 14192
// Name: usePowerupGroupConfig
// Dependencies: [19, 5262, 504, 8904, 1114, 2967, 14192, 14193, 1258, 2]
// Exports: default

// Module 14191 (usePowerupGroupConfig)
import intl4 from "intl" /* 1114 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import _modDef2967 from "module_2967" /* 2967 */;
import GuildTagUtils from "GuildTagUtils" /* 8904 */;
import _modDef14192 from "module_14192" /* 14192 */;
import _modDef14193 from "module_14193" /* 14193 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/premium/powerups/native/hooks/usePowerupGroupConfig.tsx");

export default function usePowerupGroupConfig(arg0, arg1) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  const group = arg1;
  let obj = require("get initialized");
  const items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let guildSupportsTagsResult = null != guild;
    if (guildSupportsTagsResult) {
      const obj = GuildTagUtils;
      guildSupportsTagsResult = obj.guildSupportsTags(guild);
    }
    return guildSupportsTagsResult;
  });
  const items1 = [arg1, stateFromStores];
  return react.useMemo(() => {
    let intl;
    let intl2;
    let obj3;
    let stringResult;
    if ("guildTagsBadgePacks" === group.group) {
      const obj2 = { title: intl.string(_modDef2967.KC9HRW), description: intl2.string(_modDef2967.GJiSmP), image: obj3, disabledReason: stringResult, badge: "Icon", forceStaticImages: "Icon" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef14192, animatedUrl: _modDef14193 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2967).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
