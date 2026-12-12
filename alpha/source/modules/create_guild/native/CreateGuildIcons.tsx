// Module ID: 13735
// Function ID: 13736
// Name: CreateGuildIcons
// Dependencies: [13299, 13303, 13301, 13302, 13304, 13305, 13300, 13736, 13739, 13743, 13747, 13751, 13755, 13759, 2]

// Module 13735 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13299 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13300 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13301 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13302 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13303 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13304 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13305 */;
import PencilIllocon from "PencilIllocon" /* 13736 */;
import ControllerIllocon from "ControllerIllocon" /* 13739 */;
import HeartIllocon from "HeartIllocon" /* 13743 */;
import AppleIllocon from "AppleIllocon" /* 13747 */;
import BookIllocon from "BookIllocon" /* 13751 */;
import PaintIllocon from "PaintIllocon" /* 13755 */;
import LeafIllocon from "LeafIllocon" /* 13759 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
