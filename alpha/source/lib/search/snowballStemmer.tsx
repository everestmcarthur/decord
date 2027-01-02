// Module ID: 20095
// Function ID: 20096
// Name: snowballStemmer
// Dependencies: [20096, 2]
// Exports: snowballStem

// Module 20095 (snowballStemmer)
import stem from "stem" /* 20096 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
