// Module ID: 5576
// Function ID: 5577
// Name: cloneRegExp
// Dependencies: []

// Module 5576 (cloneRegExp)
const re0 = /\w*$/;

export default function cloneRegExp(source) {
  const constructor = new source.constructor(source.source, re0.exec(source));
  constructor.lastIndex = source.lastIndex;
  return constructor;
};
