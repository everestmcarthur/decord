// Module ID: 8436
// Function ID: 8437
// Name: CollectiblesCategoriesRecord
// Dependencies: [8437, 8420, 2]

// Module 8436 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8437 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8420 */;
import size from "module_2" /* 2 */;

const f96049 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96050 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96049);
    const collections = categories.collections;
    obj.collections = collections.map(f96050);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96049);
      const collections = categories.collections;
      obj.collections = collections.map(f96050);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
