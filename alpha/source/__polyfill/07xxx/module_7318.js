// Module ID: 7318
// Function ID: 7319
// Dependencies: [7316]
// Exports: getInvertedTransformStyle

// Module 7318
import PlatformConfig2 from "PlatformConfig" /* 7316 */;


export function getInvertedTransformStyle(horizontal) {
  const PlatformConfig = PlatformConfig2.PlatformConfig;
  return horizontal ? PlatformConfig.invertedTransformStyleHorizontal : PlatformConfig.invertedTransformStyle;
}
