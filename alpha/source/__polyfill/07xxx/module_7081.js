// Module ID: 7081
// Function ID: 7082
// Dependencies: []
// Exports: enableLogging, print

// Module 7081
function print() {

}
const frozen = Object.freeze(print);

export { print };
export const enableLogging = (arg0) => {
  console.warn("[BottomSheet] could not enable logging on production!");
};
