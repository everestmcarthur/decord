// Module ID: 19608
// Function ID: 19609
// Name: conjureHomeInspirationArt
// Dependencies: [19609, 19610, 19611, 19612, 19613, 19614, 19615, 19616, 2, 19617]
// Exports: conjureHomeCarouselEntries

// Module 19608 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19609 */;
import AssetRegistry2 from "AssetRegistry" /* 19610 */;
import AssetRegistry3 from "AssetRegistry" /* 19611 */;
import AssetRegistry4 from "AssetRegistry" /* 19612 */;
import AssetRegistry5 from "AssetRegistry" /* 19613 */;
import AssetRegistry6 from "AssetRegistry" /* 19614 */;
import AssetRegistry7 from "AssetRegistry" /* 19615 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19616 */;
import AssetRegistry8 from "AssetRegistry" /* 19617 */;
import size from "module_2" /* 2 */;

let obj = { "server-calendar": AssetRegistry, "cowboy-chat-bot": AssetRegistry2, "library-voice-channel": AssetRegistry3, "flappy-discord": AssetRegistry4, "no-yelling": AssetRegistry5, "what-should-we-play": AssetRegistry6, "kd-tracker": AssetRegistry7 };
let result = size.fileFinishedImporting("modules/conjure/home/native/conjureHomeInspirationArt.tsx");

export default obj;
export const CONJURE_HOME_INSPIRATION_BACKDROP = AssetRegistry8;
export function conjureHomeCarouselEntries() {
  obj = conjureHomeInspirationEntries;
  const result = obj.conjureHomeInspirationEntries();
  return result.filter((item) => null != obj[item.id]);
}
