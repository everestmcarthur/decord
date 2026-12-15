// Module ID: 11097
// Function ID: 11098
// Name: react-native
// Dependencies: [11098]
// Exports: isKnownType

// Module 11097 (react-native)
import react_native from "react-native" /* 11098 */;


export function isKnownType(kind) {
  let value;
  ({ kind, value } = kind);
  const NativeDocumentPicker = react_native.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
