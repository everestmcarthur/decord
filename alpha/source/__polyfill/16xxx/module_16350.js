// Module ID: 16350
// Function ID: 16351
// Dependencies: []

// Module 16350

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
