// Module ID: 10809
// Function ID: 10810
// Dependencies: [2]
// Exports: getAnimatedAssetAspectRatio

// Module 10809
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/components/Graphic/GraphicTypes.shared.tsx");

export function getAnimatedAssetAspectRatio(animation) {
  return animation.asset.width / animation.asset.height;
}
