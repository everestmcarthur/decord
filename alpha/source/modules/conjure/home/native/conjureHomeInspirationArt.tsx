// Module ID: 19459
// Function ID: 19460
// Name: conjureHomeInspirationArt
// Dependencies: [19460, 19461, 19462, 19463, 19464, 19465, 19466, 19467, 2, 19468]
// Exports: conjureHomeCarouselEntries

// Module 19459 (conjureHomeInspirationArt)
import AssetRegistry from "AssetRegistry" /* 19460 */;
import AssetRegistry2 from "AssetRegistry" /* 19461 */;
import AssetRegistry3 from "AssetRegistry" /* 19462 */;
import AssetRegistry4 from "AssetRegistry" /* 19463 */;
import AssetRegistry5 from "AssetRegistry" /* 19464 */;
import AssetRegistry6 from "AssetRegistry" /* 19465 */;
import AssetRegistry7 from "AssetRegistry" /* 19466 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19467 */;
import AssetRegistry8 from "AssetRegistry" /* 19468 */;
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
