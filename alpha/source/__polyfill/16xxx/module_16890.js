// Module ID: 16890
// Function ID: 16891
// Dependencies: []

// Module 16890

export default (fn) => {
  try {
    return fn();
  } catch (err) {
    return true;
  }
};
