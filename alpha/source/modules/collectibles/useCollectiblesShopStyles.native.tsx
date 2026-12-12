// Module ID: 10431
// Function ID: 10432
// Name: useCollectiblesShopStyles
// Dependencies: [8360, 575, 10432, 2]

// Module 10431 (useCollectiblesShopStyles)
import nativeDefault from "native" /* 575 */;
import createUseCollectiblesShopStylesDefault from "createUseCollectiblesShopStyles" /* 10432 */;
import module_8360_mod from "module_8360" /* 8360 */;
import size from "module_2" /* 2 */;

let module_8360 = module_8360_mod;
const importDefaultResultResult = module_8360(nativeDefault.unsafe_rawColors.WHITE);
const saturateResult = importDefaultResultResult.saturate(1);
module_8360 = module_8360_mod;
const importDefaultResult1Result = module_8360(nativeDefault.unsafe_rawColors.BLACK);
const saturateResult1 = importDefaultResult1Result.saturate(1);
const tmp6 = createUseCollectiblesShopStylesDefault({ dark: saturateResult1, light: saturateResult });
const result = size.fileFinishedImporting("modules/collectibles/useCollectiblesShopStyles.native.tsx");

export default tmp6;
