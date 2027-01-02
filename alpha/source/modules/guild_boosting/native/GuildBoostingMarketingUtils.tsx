// Module ID: 14168
// Function ID: 14169
// Name: GuildBoostingMarketingUtils
// Dependencies: [1394, 9726, 14169, 11860, 14171, 14173, 10341, 9433, 11498, 10089, 6988, 11639, 2]
// Exports: getIconForPerk

// Module 14168 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import StageIcon from "StageIcon" /* 6988 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9433 */;
import ReactionIcon from "ReactionIcon" /* 9726 */;
import StarIcon from "StarIcon" /* 10089 */;
import UploadIcon from "UploadIcon" /* 10341 */;
import ImagesIcon from "ImagesIcon" /* 11498 */;
import StickerIcon from "StickerIcon" /* 11639 */;
import GifIcon from "GifIcon" /* 11860 */;
import SoundboardIcon from "SoundboardIcon" /* 14169 */;
import HeadphonesIcon from "HeadphonesIcon" /* 14171 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 14173 */;
import size from "module_2" /* 2 */;

const PerkIcons = PremiumConstants.PerkIcons;
const result = size.fileFinishedImporting("modules/guild_boosting/native/GuildBoostingMarketingUtils.tsx");

export function getIconForPerk(perkIcon) {
  if (PerkIcons.EMOJI === perkIcon) {
    return ReactionIcon.ReactionIcon;
  } else if (PerkIcons.SOUNDBOARD === perkIcon) {
    return SoundboardIcon.SoundboardIcon;
  } else if (PerkIcons.ANIMATED === perkIcon) {
    return GifIcon.GifIcon;
  } else if (PerkIcons.AUDIO === perkIcon) {
    return HeadphonesIcon.HeadphonesIcon;
  } else if (PerkIcons.STREAM === perkIcon) {
    return ScreenArrowIcon.ScreenArrowIcon;
  } else if (PerkIcons.UPLOAD === perkIcon) {
    return UploadIcon.UploadIcon;
  } else if (PerkIcons.CUSTOM_ROLE_ICON === perkIcon) {
    return ShieldUserIcon.ShieldUserIcon;
  } else if (PerkIcons.CUSTOMIZATION === perkIcon) {
    return ImagesIcon.ImagesIcon;
  } else if (PerkIcons.VANITY === perkIcon) {
    return StarIcon.StarIcon;
  } else if (PerkIcons.STAGE_VIDEO === perkIcon) {
    return StageIcon.StageIcon;
  } else if (PerkIcons.STICKER === perkIcon) {
    return StickerIcon.StickerIcon;
  } else {
    return ReactionIcon.ReactionIcon;
  }
}
