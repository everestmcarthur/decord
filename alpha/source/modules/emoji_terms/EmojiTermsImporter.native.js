// Module ID: 6190
// Function ID: 6191
// Name: EmojiTermsImporter
// Dependencies: [5, 1117, 6191, 6192, 6193, 6194, 6195, 6196, 6197, 6198, 6199, 6200, 6201, 6202, 6203, 6204, 6205, 6206, 6207, 6208, 6209, 6210, 6211, 6212, 6213, 6214, 6215, 6216, 6217, 6218, 6219, 2]

// Module 6190 (EmojiTermsImporter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import "AssetRegistry";
import AssetRegistry_mod from "AssetRegistry" /* 6219 */;
import size from "module_2" /* 2 */;

let c2, c3;

const f92399 = async (arg0, value) => {
  let closure_0;
  let obj3;
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp2 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          value = {};
          c2 = 1;
          c3 = 1;
          const obj5 = { value: obj3.loadDeliveredJsonAsset(AssetRegistry, "emoji_terms"), done: false };
          obj3 = AssetRegistry(value[1]);
          return obj5;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        AssetRegistry = value;
        if (value == null) {
          AssetRegistry = {};
        }
        value.default = AssetRegistry;
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp11) {
      c3 = 3;
      throw tmp11;
    }
  }
};
let obj = { bg: _asyncToGenerator(f92399), cs: _asyncToGenerator(f92399), da: _asyncToGenerator(f92399), de: _asyncToGenerator(f92399), el: _asyncToGenerator(f92399), "en-US": _asyncToGenerator(f92399), "es-ES": _asyncToGenerator(f92399), "es-419": _asyncToGenerator(f92399), fi: _asyncToGenerator(f92399), fr: _asyncToGenerator(f92399), hr: _asyncToGenerator(f92399), hu: _asyncToGenerator(f92399), it: _asyncToGenerator(f92399), ja: _asyncToGenerator(f92399), ko: _asyncToGenerator(f92399), lt: _asyncToGenerator(f92399), nl: _asyncToGenerator(f92399), no: _asyncToGenerator(f92399), pl: _asyncToGenerator(f92399), "pt-BR": _asyncToGenerator(f92399), ro: _asyncToGenerator(f92399), ru: _asyncToGenerator(f92399), "sv-SE": _asyncToGenerator(f92399), th: _asyncToGenerator(f92399), tr: _asyncToGenerator(f92399), uk: _asyncToGenerator(f92399), vi: _asyncToGenerator(f92399), "zh-CN": _asyncToGenerator(f92399), hi: _asyncToGenerator(f92399) };
let AssetRegistry = AssetRegistry_mod;
const result = size.fileFinishedImporting("modules/emoji_terms/EmojiTermsImporter.native.js");

export const emojiTermsImporter = obj;
