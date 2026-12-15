// Module ID: 9115
// Function ID: 9116
// Name: ShareConstants
// Dependencies: [9101, 2]
// Exports: isAllowedType

// Module 9115 (ShareConstants)
import _mod9101 from "module_9101" /* 9101 */;
import size from "module_2" /* 2 */;

const items = [_mod9101.AutocompleterResultTypes.USER, _mod9101.AutocompleterResultTypes.TEXT_CHANNEL, _mod9101.AutocompleterResultTypes.VOICE_CHANNEL, _mod9101.AutocompleterResultTypes.GROUP_DM];
const ALLOWED_TYPES = Array.from(items);
const result = size.fileFinishedImporting("modules/share/ShareConstants.tsx");

export { ALLOWED_TYPES };
export function isAllowedType(type) {
  return arr.includes(type.type);
}
