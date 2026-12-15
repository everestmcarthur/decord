// Module ID: 19766
// Function ID: 19767
// Name: snowballStemmer
// Dependencies: [19767, 2]
// Exports: snowballStem

// Module 19766 (snowballStemmer)
import stem from "stem" /* 19767 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
