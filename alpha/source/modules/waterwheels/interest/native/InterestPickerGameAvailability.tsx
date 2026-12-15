// Module ID: 18701
// Function ID: 18702
// Name: InterestPickerGameAvailability
// Dependencies: [6901, 2]
// Exports: isInterestPickerGameAvailable

// Module 18701 (InterestPickerGameAvailability)
import utils from "utils" /* 6901 */;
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
