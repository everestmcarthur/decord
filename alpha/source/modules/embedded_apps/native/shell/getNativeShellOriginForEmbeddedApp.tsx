// Module ID: 14454
// Function ID: 14455
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5501, 14455, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14454 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5501 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14455);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getNativeShellOriginForEmbeddedApp.tsx");

export function getNativeShellOriginForEmbeddedApp(assetURL) {
  const obj = getURLForApplication;
  const applicationRouterOrigin = obj.getApplicationRouterOrigin(assetURL);
  let nativeShellOrigin = null;
  if (null != applicationRouterOrigin) {
    nativeShellOrigin = null;
    if (applicationRouterOrigin.startsWith("https://")) {
      const tmpResult = nativeShellOrigin2;
      nativeShellOrigin = tmpResult.getNativeShellOrigin(applicationRouterOrigin);
    }
  }
  return nativeShellOrigin;
}
