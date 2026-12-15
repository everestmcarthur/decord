// Module ID: 10972
// Function ID: 10973
// Name: ChannelActionSheetUtils
// Dependencies: [5913, 7765, 6016, 2]
// Exports: copyGuildChannelOrThreadLink

// Module 10972 (ChannelActionSheetUtils)
import ChannelUtils from "ChannelUtils" /* 5913 */;
import ToastUtils from "ToastUtils" /* 6016 */;
import ClipboardUtils from "ClipboardUtils" /* 7765 */;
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
