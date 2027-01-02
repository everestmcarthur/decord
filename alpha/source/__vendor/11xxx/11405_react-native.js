// Module ID: 11405
// Function ID: 11406
// Name: react-native
// Dependencies: [11406]
// Exports: isKnownType

// Module 11405 (react-native)
import react_native from "react-native" /* 11406 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
