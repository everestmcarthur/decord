// Module ID: 13823
// Function ID: 13824
// Name: CreateGuildIcons
// Dependencies: [13387, 13391, 13389, 13390, 13392, 13393, 13388, 13824, 13827, 13831, 13835, 13839, 13843, 13847, 2]

// Module 13823 (CreateGuildIcons)
import AssetRegistryDefault from "AssetRegistry" /* 13387 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 13388 */;
import AssetRegistryDefault3 from "AssetRegistry" /* 13389 */;
import AssetRegistryDefault4 from "AssetRegistry" /* 13390 */;
import AssetRegistryDefault5 from "AssetRegistry" /* 13391 */;
import AssetRegistryDefault6 from "AssetRegistry" /* 13392 */;
import AssetRegistryDefault7 from "AssetRegistry" /* 13393 */;
import PencilIllocon from "PencilIllocon" /* 13824 */;
import ControllerIllocon from "ControllerIllocon" /* 13827 */;
import HeartIllocon from "HeartIllocon" /* 13831 */;
import AppleIllocon from "AppleIllocon" /* 13835 */;
import BookIllocon from "BookIllocon" /* 13839 */;
import PaintIllocon from "PaintIllocon" /* 13843 */;
import LeafIllocon from "LeafIllocon" /* 13847 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: AssetRegistryDefault, GAMING: AssetRegistryDefault5, FRIENDS: AssetRegistryDefault3, STUDY: AssetRegistryDefault4, CLUBS: AssetRegistryDefault6, CREATORS: AssetRegistryDefault7, LOCAL_COMMUNITY: AssetRegistryDefault2, SCHOOL_CLUB: AssetRegistryDefault6 };
const obj2 = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = obj2;
