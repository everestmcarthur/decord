// Module ID: 10884
// Function ID: 10885
// Name: ChannelActionSheetUtils
// Dependencies: [5848, 7700, 5951, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10884 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5848 */;
import ToastUtils from "ToastUtils" /* 5951 */;
import ClipboardUtils from "ClipboardUtils" /* 7700 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/ChannelActionSheetUtils.tsx");

export function copyGuildChannelOrThreadLink(guild_id, id) {
  const obj = ChannelUtils;
  const channelPermalink = obj.getChannelPermalink(guild_id, id);
  const obj2 = ClipboardUtils;
  obj2.copy(channelPermalink);
  const obj3 = ToastUtils;
  obj3.presentLinkCopied();
}
