// Module ID: 13216
// Function ID: 13217
// Name: canLaunchContextlessFrame
// Dependencies: [12340, 5499, 2]
// Exports: canLaunchContextlessFrame

// Module 13216 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5499 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12340 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
