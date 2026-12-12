// Module ID: 19618
// Function ID: 19619
// Name: snowballStemmer
// Dependencies: [19619, 2]
// Exports: snowballStem

// Module 19618 (snowballStemmer)
import stem from "stem" /* 19619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
