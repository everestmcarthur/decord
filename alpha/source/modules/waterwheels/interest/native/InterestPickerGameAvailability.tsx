// Module ID: 15947
// Function ID: 15948
// Name: InterestPickerGameAvailability
// Dependencies: [7003, 2]
// Exports: isInterestPickerGameAvailable

// Module 15947 (InterestPickerGameAvailability)
import utils from "utils" /* 7003 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerGameAvailability.tsx");

export function isInterestPickerGameAvailable(game) {
  let tmp = null != game;
  if (tmp) {
    const obj = utils;
    tmp = !obj.isAgeRestrictedContentClassification(game.contentClassification);
  }
  return tmp;
}
