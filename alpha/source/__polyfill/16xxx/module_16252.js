// Module ID: 16252
// Function ID: 16253
// Dependencies: []

// Module 16252

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
