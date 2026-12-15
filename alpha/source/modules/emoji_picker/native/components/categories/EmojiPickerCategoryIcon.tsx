// Module ID: 11251
// Function ID: 11252
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6185, 21, 9522, 9962, 6044, 11252, 9599, 11254, 11256, 7990, 11258, 11260, 8856, 11262, 8834, 2]

// Module 11251 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6044 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6185 */;
import GameControllerIcon from "GameControllerIcon" /* 7990 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8834 */;
import HeartIcon from "HeartIcon" /* 8856 */;
import TrophyIcon from "TrophyIcon" /* 9522 */;
import ReactionIcon from "ReactionIcon" /* 9599 */;
import StarIcon from "StarIcon" /* 9962 */;
import LightbulbIcon from "LightbulbIcon" /* 11252 */;
import NatureIcon from "NatureIcon" /* 11254 */;
import FoodIcon from "FoodIcon" /* 11256 */;
import BicycleIcon from "BicycleIcon" /* 11258 */;
import ObjectIcon from "ObjectIcon" /* 11260 */;
import FlagIcon from "FlagIcon" /* 11262 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const EmojiCategories = EmojiPickerConstants.EmojiCategories;
const jsx = Fragment.jsx;
const memoResult = react.memo(function EmojiPickerCategoryIcon(id) {
  id = id.id;
  if (EmojiCategories.TOP_GUILD_EMOJI === id) {
    return jsx(TrophyIcon.TrophyIcon, {});
  } else if (EmojiCategories.FAVORITES === id) {
    return jsx(StarIcon.StarIcon, {});
  } else if (EmojiCategories.RECENT === id) {
    return jsx(ClockIcon.ClockIcon, {});
  } else if (EmojiCategories.SUGGESTED === id) {
    return jsx(LightbulbIcon.LightbulbIcon, {});
  } else if (EmojiCategories.PEOPLE === id) {
    return jsx(ReactionIcon.ReactionIcon, {});
  } else if (EmojiCategories.NATURE === id) {
    return jsx(NatureIcon.NatureIcon, {});
  } else if (EmojiCategories.FOOD === id) {
    return jsx(FoodIcon.FoodIcon, {});
  } else if (EmojiCategories.ACTIVITY === id) {
    return jsx(GameControllerIcon.GameControllerIcon, {});
  } else if (EmojiCategories.TRAVEL === id) {
    return jsx(BicycleIcon.BicycleIcon, {});
  } else if (EmojiCategories.OBJECTS === id) {
    return jsx(ObjectIcon.ObjectIcon, {});
  } else if (EmojiCategories.SYMBOLS === id) {
    return jsx(HeartIcon.HeartIcon, {});
  } else if (EmojiCategories.FLAGS === id) {
    return jsx(FlagIcon.FlagIcon, {});
  } else {
    if (EmojiCategories.CUSTOM !== id) {
      const PREMIUM_UPSELL = tmp.PREMIUM_UPSELL;
    }
    return jsx(NitroWheelIcon.NitroWheelIcon, {});
  }
});
const result = size.fileFinishedImporting("modules/emoji_picker/native/components/categories/EmojiPickerCategoryIcon.tsx");

export default memoResult;
