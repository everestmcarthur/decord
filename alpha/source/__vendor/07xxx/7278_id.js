// Module ID: 7278
// Function ID: 7279
// Name: id
// Dependencies: []
// Exports: id

// Module 7278 (id)
let c0 = 0;

export const id = () => {
  const result = (c0 + 1) % Number.MAX_SAFE_INTEGER;
  c0 = result;
  return result;
};
