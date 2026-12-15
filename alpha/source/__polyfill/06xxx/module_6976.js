// Module ID: 6976
// Function ID: 6977
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6976

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
