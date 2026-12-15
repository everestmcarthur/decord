// Module ID: 7083
// Function ID: 7084
// Dependencies: []
// Exports: isFabricInstalled

// Module 7083

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
