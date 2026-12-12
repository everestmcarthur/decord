// Module ID: 14841
// Function ID: 14842
// Name: NitroIcon
// Dependencies: [19, 21, 8107, 2]
// Exports: default

// Module 14841 (NitroIcon)
import Fragment from "Fragment" /* 21 */;
import inlineStylesDefault from "inlineStyles" /* 8107 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/collectibles/native/NitroIcon.tsx");

export default function NitroIcon(width) {
  let num = width.width;
  if (num === undefined) {
    num = 106;
  }
  let num2 = width.height;
  if (num2 === undefined) {
    num2 = 26;
  }
  let str = width.color;
  if (str === undefined) {
    str = "#ffffff";
  }
  inlineStylesDefault;
  return <tmp width={num} height={num2} viewBox="0 0 106 26">{null}</tmp>;
};
