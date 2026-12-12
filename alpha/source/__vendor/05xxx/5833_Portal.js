// Module ID: 5833
// Function ID: 5834
// Name: Portal
// Dependencies: [5834, 5838, 5840, 5835, 5842]

// Module 5833 (Portal)
import _mod5834 from "module_5834" /* 5834 */;
import _mod5835 from "module_5835" /* 5835 */;
import PortalHost from "PortalHost" /* 5838 */;
import PortalProvider from "PortalProvider" /* 5840 */;
import print from "print" /* 5842 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5834.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5835.usePortal;
export const enableLogging = print.enableLogging;
