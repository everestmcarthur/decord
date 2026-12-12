// Module ID: 18426
// Function ID: 18427
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8104, 13190, 18427, 1113, 3961, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18426 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import IconButton2 from "IconButton" /* 8104 */;
import AssetRegistryDefault from "AssetRegistry" /* 13190 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18427 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef3961.G9fGlP)} maxFontSizeMultiplier={1} />;
}
