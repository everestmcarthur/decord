// Module ID: 13051
// Function ID: 13052
// Name: NavigationTTIDefinition
// Dependencies: [1266, 1350, 2]

// Module 13051 (NavigationTTIDefinition)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import AnalyticsSchema from "AnalyticsSchema" /* 1350 */;
import size from "module_2" /* 2 */;

const obj = { rootEventName: discord_common_AnalyticsUtils.SpanTtiNames.CHANNEL, componentEventName: AnalyticsSchema.SpanComponentNames.CHANNEL };
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/NavigationTTIDefinition.tsx");

export const CHANNEL_NAVIGATION_TTI = obj;
