// Module ID: 16764
// Function ID: 16765
// Name: TryItOutEditableTileBannerImageButton
// Dependencies: [19, 8786, 7917, 21, 8879, 504, 16702, 16695, 2]
// Exports: default

// Module 16764 (TryItOutEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import useDisplayProfileDefault from "useDisplayProfile" /* 8879 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16702 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8786 */;
import UserProfileStore from "UserProfileStore" /* 7917 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(user) {
  user = user.user;
  const onPress = user.onPress;
  const tmp = useDisplayProfileDefault(user.id);
  let obj = user(504);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let banner;
    const obj = { tryItOutBanner: UserProfileSettingsStore.getTryItOutChanges().tryItOutBanner, currentProfileBanner: banner };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    banner = undefined;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    return obj;
  }, items1);
  const tryItOutBanner = stateFromStoresObject.tryItOutBanner;
  const currentProfileBanner = stateFromStoresObject.currentProfileBanner;
  EditableTileBannerImageButtonDefault;
  const obj3 = user(16695);
  return <tmp3 displayProfile={tmp} bannerChange={tryItOutBanner} accessibilityValue={obj3.getBannerAccessibleValue(tryItOutBanner, currentProfileBanner)} onPress={onPress} />;
};
