// Module ID: 18799
// Function ID: 18800
// Name: RegistrationHandoff
// Dependencies: [2]
// Exports: clearRegistrationHandoff, hasRegistrationHandoff, setRegistrationHandoff

// Module 18799 (RegistrationHandoff)
import size from "module_2" /* 2 */;

let c0 = false;
const result = size.fileFinishedImporting("modules/auth/native/RegistrationHandoff.tsx");

export function setRegistrationHandoff() {
  c0 = true;
}
export function hasRegistrationHandoff() {
  return c0;
}
export function clearRegistrationHandoff() {
  c0 = false;
}
