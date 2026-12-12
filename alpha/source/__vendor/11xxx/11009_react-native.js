// Module ID: 11009
// Function ID: 11010
// Name: react-native
// Dependencies: [11010]
// Exports: isKnownType

// Module 11009 (react-native)
import react_native from "react-native" /* 11010 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
