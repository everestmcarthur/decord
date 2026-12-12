// Module ID: 9044
// Function ID: 9045
// Name: ShareConstants
// Dependencies: [9030, 2]
// Exports: isAllowedType

// Module 9044 (ShareConstants)
import _mod9030 from "module_9030" /* 9030 */;
import size from "module_2" /* 2 */;

const items = [_mod9030.AutocompleterResultTypes.USER, _mod9030.AutocompleterResultTypes.TEXT_CHANNEL, _mod9030.AutocompleterResultTypes.VOICE_CHANNEL, _mod9030.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
