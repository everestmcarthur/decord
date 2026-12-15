// Module ID: 6803
// Function ID: 6804
// Name: markup/ChannelUtils
// Dependencies: [5158, 2]
// Exports: isChannelTypeMentionable

// Module 6803 (markup/ChannelUtils)
import ChannelRecord from "ChannelRecord" /* 5158 */;
import size from "module_2" /* 2 */;

let _window;
let map;
({ isGuildSelectableChannelType: _window, isGuildVocalChannelType: map } = ChannelRecord);
const result = size.fileFinishedImporting("modules/markup/ChannelUtils.tsx");

export function isChannelTypeMentionable(type) {
  const tmp = React(type) || map(type);
  return tmp;
}
