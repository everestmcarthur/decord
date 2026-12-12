// Module ID: 11164
// Function ID: 11165
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6120, 21, 9450, 9890, 5979, 11165, 9527, 11167, 11169, 7923, 11171, 11173, 8785, 11175, 8763, 2]

// Module 11164 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5979 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6120 */;
import GameControllerIcon from "GameControllerIcon" /* 7923 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8763 */;
import HeartIcon from "HeartIcon" /* 8785 */;
import TrophyIcon from "TrophyIcon" /* 9450 */;
import ReactionIcon from "ReactionIcon" /* 9527 */;
import StarIcon from "StarIcon" /* 9890 */;
import LightbulbIcon from "LightbulbIcon" /* 11165 */;
import NatureIcon from "NatureIcon" /* 11167 */;
import FoodIcon from "FoodIcon" /* 11169 */;
import BicycleIcon from "BicycleIcon" /* 11171 */;
import ObjectIcon from "ObjectIcon" /* 11173 */;
import FlagIcon from "FlagIcon" /* 11175 */;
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
