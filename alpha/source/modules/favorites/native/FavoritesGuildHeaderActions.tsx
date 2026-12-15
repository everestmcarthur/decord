// Module ID: 18537
// Function ID: 18538
// Name: FavoritesGuildHeaderActions
// Dependencies: [19, 21, 8172, 13278, 18538, 1113, 4023, 2]
// Exports: FavoritesGuildHeaderActionButton

// Module 18537 (FavoritesGuildHeaderActions)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import IconButton2 from "IconButton" /* 8172 */;
import AssetRegistryDefault from "AssetRegistry" /* 13278 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18538 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const IconButton = IconButton2.IconButton;
  const intl = intl2.intl;
  return <IconButton variant="secondary" size="sm" icon={AssetRegistryDefault} onPress={FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet} accessibilityLabel={intl.string(_modDef4023.G9fGlP)} maxFontSizeMultiplier={1} />;
}
