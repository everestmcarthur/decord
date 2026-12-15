// Module ID: 5898
// Function ID: 5899
// Name: Portal
// Dependencies: [5899, 5903, 5905, 5900, 5907]

// Module 5898 (Portal)
import _mod5899 from "module_5899" /* 5899 */;
import _mod5900 from "module_5900" /* 5900 */;
import PortalHost from "PortalHost" /* 5903 */;
import PortalProvider from "PortalProvider" /* 5905 */;
import print from "print" /* 5907 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5899.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5900.usePortal;
export const enableLogging = print.enableLogging;
