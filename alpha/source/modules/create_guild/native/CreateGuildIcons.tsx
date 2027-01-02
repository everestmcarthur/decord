// Module ID: 14350
// Function ID: 14351
// Name: CreateGuildIcons
// Dependencies: [13973, 13977, 13975, 13976, 13978, 13979, 13974, 14351, 14354, 14358, 14362, 14366, 14370, 14374, 2]

// Module 14350 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13973 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13974 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13975 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13976 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13977 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13978 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13979 */;
import PencilIllocon from "PencilIllocon" /* 14351 */;
import ControllerIllocon from "ControllerIllocon" /* 14354 */;
import HeartIllocon from "HeartIllocon" /* 14358 */;
import AppleIllocon from "AppleIllocon" /* 14362 */;
import BookIllocon from "BookIllocon" /* 14366 */;
import PaintIllocon from "PaintIllocon" /* 14370 */;
import LeafIllocon from "LeafIllocon" /* 14374 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
