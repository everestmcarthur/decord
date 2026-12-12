// Module ID: 18381
// Function ID: 18382
// Name: CategoryChannel
// Dependencies: [2, 18382, 18389, 18405]

// Module 18381 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18382 */;
import ThreadChannelDefault from "ThreadChannel" /* 18389 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18405 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
