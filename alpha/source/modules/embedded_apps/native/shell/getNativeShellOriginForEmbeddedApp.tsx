// Module ID: 14364
// Function ID: 14365
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5438, 14365, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14364 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5438 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14365);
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
