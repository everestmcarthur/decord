// Module ID: 8367
// Function ID: 8368
// Name: CollectiblesCategoriesRecord
// Dependencies: [8368, 8351, 2]

// Module 8367 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8368 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8351 */;
import size from "module_2" /* 2 */;

const f95477 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95478 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95477);
    const collections = categories.collections;
    obj.collections = collections.map(f95478);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95477);
      const collections = categories.collections;
      obj.collections = collections.map(f95478);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
