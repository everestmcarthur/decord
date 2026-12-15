// Module ID: 9334
// Function ID: 9335
// Name: guildEventDetailsParser
// Dependencies: [6788, 2]

// Module 9334 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6788 */;
import size from "module_2" /* 2 */;

const reactParserForResult = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = reactParserForResult;
