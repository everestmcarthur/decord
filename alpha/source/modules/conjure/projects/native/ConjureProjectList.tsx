// Module ID: 19628
// Function ID: 19629
// Name: ConjureProjectList
// Dependencies: [5, 32, 19, 17, 5880, 1233, 5167, 21, 575, 5307, 1659, 5852, 6760, 7485, 1113, 4443, 19365, 5826, 19629, 19630, 6956, 9177, 5817, 5472, 1634, 1381, 19631, 19290, 19170, 1506, 504, 19632, 5837, 5843, 14719, 19176, 19285, 19619, 19608, 19616, 19633, 5735, 19281, 19286, 10894, 5479, 19311, 7885, 19287, 19190, 7771, 8172, 7486, 12525, 5840, 7878, 6766, 10692, 19635, 10935, 19636, 13332, 5810, 19597, 19620, 13305, 17175, 2]
// Exports: default

// Module 19628 (ConjureProjectList)
import nativeDefault from "native" /* 575 */;
import intl12 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import RootNavigationRef from "RootNavigationRef" /* 5479 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5735 */;
import Text_Text from "Text/Text" /* 5826 */;
import spring_spring from "spring/spring" /* 5837 */;
import timing_timing from "timing/timing" /* 5852 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7878 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9177 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10894 */;
import filterConjureProjectsByName from "filterConjureProjectsByName" /* 14719 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19176 */;
import ConjureEffortPicker from "ConjureEffortPicker" /* 19281 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 19365 */;
import useConjureCollapsedProjectsDefault from "useConjureCollapsedProjects" /* 19629 */;
import ConjureServerProjectRowDefault from "ConjureServerProjectRow" /* 19630 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5880 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import GuildStore from "GuildStore" /* 5167 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
let _require, c3, c6, closure_3, dependencyMap, focused, importDefault, navigation, project, set;

let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp;
let tmp2;
let tmp9;
const useSafeAreaInsetsDefault = tmp9(1634);
const _modDef1659 = tmp9(1659);
const springPresets = tmp2(5843);
const timingPresets = tmp2(6760);
const ThemedGradientDefault = tmp9(10692);
const ChatInputActionButtonDefault = tmp9(13305);
const useAnimatedKeyboardHeightDefault = tmp9(19170);
const useConjureLandingModelCatalogDefault = tmp9(19285);
const ConjureLandingModelChoices = tmp(19286);
const ConjureNativeComposerDefault = tmp9(19597);
const useConjureNativeHomeCreateDefault = tmp9(19619);
const useConjureServerProjectsDefault = tmp9(19632);
const ConjureProjectListGradientDefault = tmp9(19635);
const ConjureHomeFeaturedProjectsDefault = tmp9(19636);
function ExpandingSearchBar(open) {
  let SearchBar;
  let intl;
  let items4;
  let obj2;
  let obj3;
  let onBlur;
  let onChange;
  let ref;
  let str;
  let str2;
  let tmp10;
  let tmp11;
  let tmp9;
  open = open.open;
  let sharedValue;
  let sharedValue1;
  ({ onChange, onBlur, ref } = open);
  const tmp = closure_16();
  let tmp2 = open;
  const tmp4 = open(sharedValue1[10]);
  let num = 0;
  const useSharedValue = tmp4.useSharedValue;
  if (open) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const tmp2Result = tmp2(sharedValue1[10]);
  sharedValue1 = tmp2Result.useSharedValue(0);
  const items = [open, sharedValue];
  const effect = react.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (open) {
      num = 1;
    }
    const result = set(withTiming(num, timingPresets.timingFast));
  }, items);
  const items1 = [sharedValue1];
  const callback = react.useCallback((nativeEvent) => sharedValue1.set(nativeEvent.nativeEvent.layout.height), items1);
  const items2 = [closure_18, sharedValue, sharedValue1];
  let c0;
  let c1;
  [tmp9, tmp10, tmp11] = items2;
  const tmp2Result2 = tmp2(sharedValue1[10]);
  class ConjureProjectListTsx1 {
    constructor() {
      let value;
      const obj = { height: value * _undefined2.get(), opacity: _undefined.get() };
      value = _undefined.get();
      return obj;
    }
  }
  const items3 = [tmp10, tmp11];
  ConjureProjectListTsx1.__closure = items3;
  ConjureProjectListTsx1.__workletHash = 7355711429035;
  ConjureProjectListTsx1.__initData = tmp9;
  const animatedStyle = tmp2Result2.useAnimatedStyle(ConjureProjectListTsx1);
  let obj = { style: items4, pointerEvents: str, accessibilityElementsHidden: !open, importantForAccessibility: str2, children: closure_12(closure_8, obj2) };
  items4 = [tmp.searchClip, animatedStyle];
  str = "none";
  const View = sharedValue(tmp3[10]).View;
  const tmp14 = sharedValue;
  if (open) {
    str = "auto";
  }
  str2 = "no-hide-descendants";
  if (open) {
    str2 = "auto";
  }
  obj2 = { style: tmp.searchContent, onLayout: callback, children: closure_12(SearchBar, obj3) };
  obj3 = { ref, size: "md", onChange, onBlur, accessibilityLabel: intl.string(tmp14(sharedValue1[15]).u0kEN9) };
  SearchBar = tmp2(tmp3[13]).SearchBar;
  intl = tmp2(tmp3[14]).intl;
  return closure_12(View, obj);
}
function ShowMoreToggle(expanded) {
  let Text;
  let obj2;
  expanded = expanded.expanded;
  const onPress = expanded.onPress;
  const obj = { style: closure_16().showMore, hitSlop: rect, accessibilityRole: "button", accessibilityState: { expanded }, onPress, children: authStore2(Text, obj2) };
  const tmp3 = AnimatedPressableOpacityDefault;
  Text = Text_Text.Text;
  const intl = intl12.intl;
  const string = intl.string;
  const tmp4 = _modDef4443;
  obj2 = { variant: "body-sm/medium", color: "text-muted", children: string(expanded ? tmp4["ErYwU+"] : tmp4.Im1k9X) };
  return authStore2(tmp3, obj);
}
function ProjectSection(title) {
  let expanded;
  let items;
  let onMore;
  let onPress;
  let projects;
  let require;
  let visibleProjects;
  ({ projects, onOpen: require, onMore: importDefault, onShowLess: dependencyMap } = title);
  expanded = undefined;
  title = title.title;
  const tmp = closure_16();
  const tmp3 = useConjureCollapsedProjectsDefault(projects);
  ({ visibleProjects, expanded } = tmp3);
  const setExpanded = tmp3.setExpanded;
  let tmp8Result = null;
  if (0 !== projects.length) {
    const obj2 = { style: tmp.section, children: items };
    const obj3 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp.sectionTitle, children: title };
    items = [closure_12(Text_Text.Text, obj3), , ];
    const obj4 = {
      style: tmp.rows,
      children: visibleProjects.map((project) => {
          const obj = { project, onPress: require, onMore: importDefault };
          return authStore2(ConjureServerProjectRowDefault, obj, project.id);
        })
    };
    items[1] = closure_12(closure_8, obj4);
    let tmp10Result = null;
    const tmp10 = closure_12;
    const tmp8 = closure_13;
    const tmp9 = closure_8;
    if (tmp4) {
      let obj = {
        expanded,
        onPress() {
              if (expanded) {
                dependencyMap();
              }
              setExpanded(!expanded);
            }
      };
      tmp10Result = tmp10(ShowMoreToggle, obj);
    }
    items[2] = tmp10Result;
    tmp8Result = tmp8(tmp9, obj2);
  }
  return tmp8Result;
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: metroRequire, StyleSheet: metroImportDefault, View: metroImportAll } = react_native);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let rect = { top: nativeDefault.space.PX_8, bottom: nativeDefault.space.PX_8 };
let createStyles = createStyles_mod;
let obj = { root: obj2, body: { flex: 1 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, heading: obj3, searchClip: { overflow: "hidden" }, searchContent: obj4, hero: obj5, section: obj6, sectionTitle: obj7, rows: obj8, showMore: obj9, listState: obj10, noAccess: obj11, noAccessButton: { alignSelf: "flex-start" }, error: obj12, headerActions: obj13, composerAccessory: { flex: 1, flexDirection: "row", justifyContent: "flex-end" } };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { paddingTop: nativeDefault.space.PX_8 };
obj4 = { paddingTop: nativeDefault.space.PX_16 };
obj5 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj6 = { gap: nativeDefault.space.PX_8 };
obj7 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj8 = { gap: nativeDefault.space.PX_4 };
obj9 = { alignSelf: "flex-start", paddingHorizontal: nativeDefault.space.PX_8 };
obj10 = { alignItems: "center", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_24 };
obj11 = { gap: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_8 };
obj12 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
obj13 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_16 = createStyles(obj);
createStyles = createStyles_mod;
let closure_17 = createStyles.createStyles((marginTop, height, bottom, arg3) => {
  let obj2;
  let rect1;
  let sum;
  const obj = { scroll: { flex: 1, marginTop }, scrollDivider: rect, listContent: obj2, scrimSpacer: { height }, disclaimer: rect1 };
  rect = { position: "absolute", top: marginTop, left: 0, right: 0, height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
  obj2 = { paddingTop: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: sum + nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
  sum = height + arg3 + bottom;
  rect1 = { position: "absolute", left: 0, right: 0, bottom, paddingHorizontal: nativeDefault.space.PX_16, textAlign: "center" };
  return obj;
});
let closure_18 = { code: "(function ConjureProjectListTsx1(){let[progress,contentHeight]=this.__closure;return{height:progress.get()*contentHeight.get(),opacity:progress.get()};})" };
let closure_22 = { code: "(function ConjureProjectListTsx2(){let[keyboardHeight]=this.__closure;return{paddingBottom:keyboardHeight.get()};})" };
let closure_23 = { code: "(function ConjureProjectListTsx3(){let[keyboardHeight,bottomInset,disclaimerHeight]=this.__closure;return{paddingBottom:Math.max(keyboardHeight.get(),bottomInset+disclaimerHeight)};})" };
let closure_24 = { code: "(function ConjureProjectListTsx4(){let[dividerOpacity]=this.__closure;return{opacity:dividerOpacity.get()};})" };
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectList.tsx");

export default function ConjureProjectList(guildId) {
  let Button2;
  let Text2;
  let _undefined;
  let _undefined2;
  let c1;
  let c4;
  let closure_2;
  let createError;
  let handleSend;
  let intl;
  let intl10;
  let intl11;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items30;
  let items31;
  let items32;
  let items33;
  let items34;
  let items35;
  let items36;
  let obj11;
  let obj20;
  let obj32;
  let obj38;
  let obj39;
  let obj7;
  let sending;
  let tmp18;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp36;
  let tmp37;
  let tmp6;
  let tmp60;
  let tmp61;
  let tmp76Result;
  let tmp76Result2;
  let tmp83Result2;
  let tmp95;
  let tmp9Result4;
  let tmpResult20;
  guildId = guildId.guildId;
  importDefault = undefined;
  dependencyMap = undefined;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  navigation = undefined;
  let participating;
  let shared;
  let sharedValue;
  let open;
  let closure_11;
  let ref1;
  let first1;
  let closure_14;
  let callback3;
  closure_16 = undefined;
  let callback6;
  let memo2;
  let first2;
  let onChange;
  let ref2;
  let first3;
  closure_23 = undefined;
  sending = undefined;
  let callback11;
  let callback13;
  let ref;
  let tmp = guildId;
  let tmp2 = dependencyMap;
  let obj = guildId(6956);
  const headerHeight = obj.useHeaderHeight();
  let obj2 = navigation;
  let tmp4 = _slicedToArray;
  [tmp6, c1] = _slicedToArray(navigation.useState(0), 2);
  const tmp5 = _slicedToArray(navigation.useState(0), 2);
  const callback = navigation.useCallback((nativeEvent) => _undefined(nativeEvent.nativeEvent.layout.height), []);
  const tmp8 = closure_16();
  dependencyMap = tmp8;
  let tmp9 = importDefault;
  const tmp10 = useIsUsingClientThemeDefault();
  let obj3 = guildId(5817);
  const token = obj3.useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj4 = guildId(5472);
  let gradientValue = obj4.useGradientValue(guildId(5472).GradientPercentage.END);
  if (gradientValue == null) {
    gradientValue = token;
  }
  const bottom = useSafeAreaInsetsDefault().bottom;
  let bound = bottom;
  const tmpResult = tmp(1381);
  if (tmpResult.isIOS()) {
    const _Math = Math;
    bound = Math.max(0, bottom - nativeDefault.space.PX_12);
  }
  const isConjureEligibleGuild = tmp(19631).isConjureEligibleGuild;
  tmp(19631);
  const tmpResult12 = tmp(19290);
  let result = isConjureEligibleGuild(tmpResult12.useConjureEligibleGuilds("ConjureProjectList"), guildId);
  _asyncToGenerator = result;
  [tmp18, c4] = tmp4(obj2.useState(0), 2);
  let num = 0;
  tmp4(obj2.useState(0), 2);
  const callback1 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (result) {
    num = tmp18;
  }
  const tmp20 = callback6(headerHeight, tmp6, bound, num);
  const tmp21 = useAnimatedKeyboardHeightDefault();
  let items = [first3, tmp21];
  let c0;
  [tmp22, tmp23] = items;
  const tmpResult13 = tmp(1659);
  class ConjureProjectListTsx2 {
    constructor() {
      const obj = { paddingBottom: _undefined.get() };
      return obj;
    }
  }
  const items1 = [tmp23];
  ConjureProjectListTsx2.__closure = items1;
  ConjureProjectListTsx2.__workletHash = 5625378693885;
  ConjureProjectListTsx2.__initData = tmp22;
  const animatedStyle = tmpResult13.useAnimatedStyle(ConjureProjectListTsx2);
  const items2 = [closure_23, tmp21, bound, num];
  c0 = undefined;
  importDefault = undefined;
  let c2;
  [tmp25, tmp26, tmp27, tmp28] = items2;
  const tmpResult14 = tmp(1659);
  class ConjureProjectListTsx3 {
    constructor() {
      const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
      return obj;
    }
  }
  const items3 = [tmp26, tmp27, tmp28];
  ConjureProjectListTsx3.__closure = items3;
  ConjureProjectListTsx3.__workletHash = 12965725992816;
  ConjureProjectListTsx3.__initData = tmp25;
  const animatedStyle1 = tmpResult14.useAnimatedStyle(ConjureProjectListTsx3);
  const tmpResult15 = tmp(1506);
  navigation = tmpResult15.useNavigation();
  const items4 = [closure_11];
  const items5 = [guildId];
  const tmpResult16 = tmp(504);
  const stateFromStores = tmpResult16.useStateFromStores(items4, () => {
    const guild = GuildStore.getGuild(guildId);
    let name;
    if (guild != null) {
      name = guild.name;
    }
    return name;
  }, items5);
  const tmp32 = useConjureServerProjectsDefault(guildId);
  participating = tmp32.participating;
  shared = tmp32.shared;
  const fetchState = tmp32.fetchState;
  ref = obj2.useRef(null);
  const tmpResult17 = tmp(1659);
  sharedValue = tmpResult17.useSharedValue(0);
  const items6 = [sharedValue];
  const callback2 = obj2.useCallback((nativeEvent) => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (nativeEvent.nativeEvent.contentOffset.y > 8) {
      num = 1;
    }
    const result = set(withSpring(num, springPresets.Reanimated3DefaultSpringConfig));
  }, items6);
  const items7 = [sending, sharedValue];
  c0 = undefined;
  [tmp36, tmp37] = items7;
  const tmpResult18 = tmp(1659);
  class ConjureProjectListTsx4 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items8 = [tmp37];
  ConjureProjectListTsx4.__closure = items8;
  ConjureProjectListTsx4.__workletHash = 11400051640540;
  ConjureProjectListTsx4.__initData = tmp36;
  const animatedStyle2 = tmpResult18.useAnimatedStyle(ConjureProjectListTsx4);
  const tmp4Result6 = tmp4(obj2.useState(false), 2);
  open = tmp4Result6[0];
  closure_11 = tmp4Result6[1];
  ref1 = obj2.useRef(null);
  const tmp4Result7 = tmp4(obj2.useState(""), 2);
  first1 = tmp4Result7[0];
  closure_14 = tmp44;
  const items9 = [open];
  callback3 = obj2.useCallback(() => {
    const tmp = first;
    if (tmp) {
      const current3 = ref1.current;
      const tmp9 = ref1;
      if (current3 != null) {
        current3.blur();
      }
      const current4 = tmp9.current;
      if (current4 != null) {
        current4.setText("");
      }
      closure_14("");
      closure_11(false);
    } else {
      closure_11(true);
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0 });
      }
      const current2 = ref1.current;
      if (current2 != null) {
        current2.focus();
      }
    }
  }, items9);
  const callback4 = obj2.useCallback(() => {
    const current = ref.current;
    let scrollToResult;
    if (current != null) {
      scrollToResult = current.scrollTo({ y: 0 });
    }
    return scrollToResult;
  }, []);
  const items10 = [first1];
  const items11 = [participating, first1];
  const callback5 = obj2.useCallback(() => {
    if ("" === first1.trim()) {
      closure_11(false);
    }
  }, items10);
  const memo = obj2.useMemo(() => {
    const obj = filterConjureProjectsByName;
    return obj.filterConjureProjectsByName(participating, first1);
  }, items11);
  const items12 = [shared, first1];
  const memo1 = obj2.useMemo(() => {
    const obj = filterConjureProjectsByName;
    return obj.filterConjureProjectsByName(shared, first1);
  }, items12);
  closure_16 = tmp48;
  const items13 = [guildId];
  callback6 = obj2.useCallback((id, project_list) => {
    let str = project_list;
    if (project_list === undefined) {
      str = "project_list";
    }
    const obj = conjureStandaloneScenes;
    const result = obj.pushServerProjectScreen(guildId, id, str);
  }, items13);
  const items14 = [callback6];
  const callback7 = obj2.useCallback((id) => callback6(id.id), items14);
  const items15 = [guildId, callback6];
  memo2 = obj2.useMemo(() => {
    const obj = conjureStandaloneScenes;
    return obj.projectOpener(guildId, (arg0) => callback6(arg0, "remix"));
  }, items15);
  const items16 = [navigation, callback6];
  const callback8 = obj2.useCallback((arg0) => {
    if (navigation.isFocused()) {
      callback6(arg0, "create");
    }
  }, items16);
  useConjureLandingModelCatalogDefault();
  const tmp4Result8 = tmp4(obj2.useState(null), 2);
  first2 = tmp4Result8[0];
  onChange = tmp4Result8[1];
  ({ sending, createError, handleSend } = useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 }));
  useConjureNativeHomeCreateDefault({ guildId, modelSettings: first2, onCreated: callback8 });
  ref2 = obj2.useRef(null);
  const callback9 = obj2.useCallback(() => {
    const current = ref2.current;
    let blurResult;
    if (current != null) {
      blurResult = current.blur();
    }
    return blurResult;
  }, []);
  [tmp60, tmp61] = tmp4(obj2.useState(false), 2);
  tmp4(obj2.useState(false), 2);
  const callback10 = obj2.useCallback((arg0) => {
    const current = ref2.current;
    let replaceTextResult;
    if (current != null) {
      replaceTextResult = current.replaceText(arg0);
    }
    return replaceTextResult;
  }, []);
  const memo3 = obj2.useMemo(() => {
    const obj = guildId(closure_2[38]);
    const result = obj.conjureHomeCarouselEntries();
    return result.slice(0, guildId(closure_2[39]).CONJURE_FEATURED_PROJECT_COUNT);
  }, []);
  const items17 = [sharedValue];
  const tmpResult19 = tmp(504);
  const stateFromStores1 = tmpResult19.useStateFromStores(items17, () => sharedValue.isConnected());
  const tmp4Result10 = tmp4(obj2.useState(false), 2);
  first3 = tmp4Result10[0];
  closure_23 = tmp4Result10[1];
  if (!sending) {
    sending = first3;
  }
  const items18 = [sending, guildId, first2, navigation, callback6];
  callback11 = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_1;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        let closure_0;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = undefined;
            const tmp25 = sending;
            if (!tmp25) {
              const obj4 = { guildId, modelSettings: first2, onImporting };
              c2 = 1;
              c3 = 1;
              const obj5 = { value: tmp(c2[40])(obj4), done: false };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_0 = value;
          const isFocusedResult = null != closure_0 && closure_129_5.isFocused();
          if (isFocusedResult) {
            closure_129_17(closure_0, "create");
          }
        }
        c3 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp21) {
        c3 = 3;
        throw tmp21;
      }
    }
  }), items18);
  const items19 = [first2];
  const items20 = [guildId, memo2];
  const callback12 = obj2.useCallback(() => {
    let ConjureEffortPickerSheet;
    let obj2;
    let tmp4;
    const tmp3 = ActionSheetActionCreators;
    const showActionSheet = tmp3.showActionSheet;
    let CONJURE_DEFAULT_TIER_SETTINGS = first2;
    const obj = { key: ConjureEffortPicker.CONJURE_EFFORT_PICKER_SHEET_KEY, content: tmp4(ConjureEffortPickerSheet, obj2) };
    ConjureEffortPickerSheet = ConjureEffortPicker.ConjureEffortPickerSheet;
    tmp4 = authStore2;
    if (first2 == null) {
      CONJURE_DEFAULT_TIER_SETTINGS = ConjureLandingModelChoices.CONJURE_DEFAULT_TIER_SETTINGS;
    }
    obj2 = { initialSettings: CONJURE_DEFAULT_TIER_SETTINGS, onChange };
    showActionSheet(obj);
  }, items19);
  callback13 = obj2.useCallback((project) => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: authStore2(ConjureRemixSheetDefault, obj2) };
    obj2 = { project, currentGuildId: guildId, onRemixed: memo2 };
    showActionSheet(obj);
  }, items20);
  let obj5 = { latest: null, route: "t", loading: set };
  const useRef = obj2.useRef;
  set = new Set();
  ref = useRef(obj5);
  const effect = obj2.useEffect(() => {
    function forgetIfLeft() {
      let key;
      const obj = rootNavigationRef;
      if (rootNavigationRef != null) {
        const currentRoute = obj.getCurrentRoute();
        if (currentRoute != null) {
          key = currentRoute.key;
        }
      }
      if (key !== current.route) {
        current.latest = null;
      }
    }
    const current = ref.current;
    let obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (rootNavigationRef != null) {
      rootNavigationRef.addListener("state", forgetIfLeft);
    }
    return () => {
      const obj = rootNavigationRef;
      if (rootNavigationRef != null) {
        obj.removeListener("state", forgetIfLeft);
      }
      current.latest = null;
    };
  }, []);
  const useCallback = obj2.useCallback;
  _require = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj5;
    let obj8;
    let onOpenSettings;
    let tmp3;
    project = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      let c4;
      try {
        let tmp;
        let current;
        c6 = 2;
        if (0 === focused) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            tmp = undefined;
            current = ref.current;
            current.latest = project.id;
            const obj9 = project(closure_2_2[45]);
            const rootNavigationRef = obj9.getRootNavigationRef();
            let key;
            if (rootNavigationRef != null) {
              const currentRoute = rootNavigationRef.getCurrentRoute();
              if (currentRoute != null) {
                key = currentRoute.key;
              }
            }
            current.route = key;
            const loading2 = current.loading;
            if (!loading2.has(project.id)) {
              const loading3 = current.loading;
              loading3.add(project.id);
              c4 = 1;
              const obj4 = {
                project,
                muted: obj5.isConjureProjectMuted(settings.settings, project.id),
                openChat() {
                            return closure_2_17(closure_0.id);
                          },
                onRemix() {
                            return closure_2_26(closure_0);
                          },
                onMove() {
                            const obj = {
                              projectId: closure_0.id,
                              onMakeCopy() {
                                return closure_2_26(closure_1_0);
                              }
                            };
                            return onOpenSettings(closure_2[48])(obj);
                          },
                onOpenSettings
              };
              const loadConjureProjectActions = project(closure_2_2[46]).loadConjureProjectActions;
              const tmp31 = project(closure_2_2[46]);
              obj5 = project(closure_2_2[47]);
              onOpenSettings = function onOpenSettings() {
                let guild_id;
                let obj2;
                let tmp2;
                let tmp3;
                const tmp = closure_0(closure_2[41]);
                const showActionSheet = tmp.showActionSheet;
                const obj = { key: closure_0(closure_2[49]).CONJURE_SETTINGS_SHEET_KEY, content: tmp2(tmp3, obj2) };
                obj2 = { projectId: closure_0.id, guildId: guild_id, initialTab: "project", isPreview: true };
                guild_id = closure_0.guild_id;
                tmp2 = closure_3_12;
                tmp3 = onOpenSettings(closure_2[49]);
                if (guild_id == null) {
                  guild_id = closure_2_0;
                }
                return showActionSheet(obj);
              };
              focused = 2;
              c6 = 1;
              const obj6 = { value: loadConjureProjectActions(obj4), done: false };
              return obj6;
            }
          }
        } else if (1 === tmp4) {
          c4 = 0;
          onOpenSettings = current.loading;
          onOpenSettings.delete(project.id);
          throw closure_3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          const loading = current.loading;
          loading.delete(project.id);
          c6 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          tmp = value;
          c4 = 0;
          const loading4 = current.loading;
          loading4.delete(project.id);
          const isFocusedResult = current.latest === project.id && focused.isFocused();
          if (isFocusedResult) {
            let obj = { key: "ConjureProjectActions", header: obj8, hasIcons: true, options: onOpenSettings };
            obj8 = { title: project.name };
            const showSimpleActionSheet = project(closure_2_2[50]).showSimpleActionSheet;
            const tmp12 = project(closure_2_2[50]);
            onOpenSettings = tmp.map((label) => ({ label: label.label, IconComponent: label.IconComponent, isDestructive: label.destructive, onPress: label.action }));
            const result = showSimpleActionSheet(obj);
          }
        }
        c6 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp35) {
        closure_3 = tmp35;
        if (0 === c4) {
          c6 = 3;
          throw tmp35;
        } else {
          focused = 1;
        }
      }
    }
  });
  const items21 = [guildId, navigation, callback6, callback13];
  const callback14 = useCallback(function() {
    return project(...arguments);
  }, items21);
  const items22 = [result, tmp48, first3, navigation, callback11, open, tmp8.headerActions, callback3];
  const effect1 = obj2.useEffect(() => {
    let expanded;
    let fn;
    let headerActions;
    let onPress;
    let onPress2;
    let tmp = navigation;
    const setOptions = navigation.setOptions;
    if (closure_16) {
      fn = () => {
        let FileUpIcon;
        let MagnifyingGlassIcon;
        let intl;
        let intl2;
        let items;
        let obj3;
        let obj4;
        let obj6;
        let tmp12;
        let tmp3 = null;
        const obj = { style: headerActions.headerActions, children: items };
        const tmp = first1;
        const tmp2 = ref;
        if (closure_1_16) {
          const obj2 = { variant: "icon-only", icon: ref1(MagnifyingGlassIcon, obj3), onPress, accessibilityLabel: intl.string(c1(headerActions[15]).u0kEN9), accessibilityState: obj4 };
          const IconButton = guildId(headerActions[51]).IconButton;
          obj3 = { color: c1(headerActions[8]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          MagnifyingGlassIcon = guildId(headerActions[52]).MagnifyingGlassIcon;
          intl = guildId(headerActions[14]).intl;
          obj4 = { expanded };
          tmp3 = ref1(IconButton, obj2);
        }
        items = [tmp3, ];
        if (first3) {
          const obj5 = { variant: "icon-only", icon: ref1(FileUpIcon, obj6), onPress: onPress2, loading: first3, disabled: first3, accessibilityLabel: intl2.string(c1(headerActions[15])["p/k5i7"]) };
          const IconButton2 = guildId(headerActions[51]).IconButton;
          obj6 = { color: c1(headerActions[8]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
          FileUpIcon = guildId(headerActions[53]).FileUpIcon;
          intl2 = guildId(headerActions[14]).intl;
          tmp12 = ref1(IconButton2, obj5);
        } else {
          tmp12 = null;
        }
        items[1] = tmp12;
        return tmp(tmp2, obj);
      };
    } else {
      let tmp2 = c3;
    }
    setOptions({ headerRight: fn });
  }, items22);
  if (participating.length > 0 || shared.length > 0) {
    if (0 === memo.length) {
      let tmp85Result;
      let tmp87;
      if (0 === memo1.length) {
        let obj6 = { style: tmp8.listState, children: ref1(Text2, obj7) };
        obj7 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(_modDef4443.X37fkR) };
        Text2 = tmp(5826).Text;
        intl3 = tmp(1113).intl;
        tmp76Result2 = ref1(ref, obj6);
      }
      let obj8 = { style: tmp8.root, children: items23 };
      if (tmp10) {
        tmp85Result = tmp85(ThemedGradientDefault, { absolute: true, mix: true });
        tmp87 = tmp85;
      } else {
        tmp85Result = tmp85(ConjureProjectListGradientDefault, {});
        tmp87 = tmp85;
      }
      items23 = [tmp85Result, , , , ];
      let obj9 = { style: items24, children: items30 };
      items24 = [tmp8.body, animatedStyle];
      const obj10 = { ref, style: null, contentContainerStyle: null, scrollIndicatorInsets: obj11, keyboardShouldPersistTaps: "handled", keyboardDismissMode: "on-drag", onScroll: callback2, scrollEventThrottle: 16, onScrollBeginDrag: callback9, children: items27 };
      ({ scroll: obj23.style, listContent: obj23.contentContainerStyle } = tmp20);
      obj11 = { bottom: tmp6 + num + bound };
      const obj12 = { style: tmp8.heading, children: items26 };
      const obj13 = { style: tmp8.hero, accessible: true, accessibilityRole: "header", children: items25 };
      const View = _modDef1659.View;
      const obj14 = { variant: "nitro-sm", color: "text-muted", children: intl4.string(_modDef4443["t5Ls6/"]) };
      const Text3 = tmp(5826).Text;
      intl4 = tmp(1113).intl;
      items25 = [tmp87(Text3, obj14), ];
      let tmp87Result = null;
      const tmp88 = participating;
      if (null != stateFromStores) {
        const obj15 = { variant: "nitro-sm", color: "text-default", lineClamp: 2, children: stateFromStores };
        tmp87Result = tmp87(tmp(5826).Text, obj15);
      }
      items25[1] = tmp87Result;
      items26 = [first1(ref, obj13), ];
      let tmp87Result5 = null;
      if (participating.length > 0 || shared.length > 0) {
        const obj16 = { open, onChange: tmp4Result7[1], onBlur: callback5, ref: ref1 };
        tmp87Result5 = tmp87(first2, obj16);
      }
      items26[1] = tmp87Result5;
      items27 = [first1(ref, obj12), , , , , ];
      let tmp83Result = null;
      if (!result) {
        tmp83Result = null;
        if (stateFromStores1) {
          const obj17 = { style: tmp8.noAccess, children: items28 };
          const obj18 = { variant: "body-md/normal", color: "text-default", children: intl5.string(_modDef4443["+aodaP"]) };
          const Text4 = tmp(5826).Text;
          intl5 = tmp(1113).intl;
          items28 = [tmp87(Text4, obj18), ];
          const obj19 = { style: tmp8.noAccessButton, children: tmp87(Button2, obj20) };
          obj20 = {
            variant: "primary",
            text: intl6.string(_modDef4443.q5uYqG),
            onPress() {
                      return _undefined(closure_2[59])(undefined, { focusComposer: true });
                    }
          };
          Button2 = tmp(5840).Button;
          intl6 = tmp(1113).intl;
          items28[1] = tmp87(ref, obj19);
          tmp83Result = tmp83(tmp84, obj17);
        }
      }
      items27[1] = tmp83Result;
      const obj21 = { title: tmpResult20.conjureHomeYourProjectsTitle(guildId, stateFromStores), projects: memo, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      tmpResult20 = tmp(19632);
      items27[2] = tmp87(ref2, obj21);
      const obj22 = { title: intl7.string(_modDef4443["0A2hXa"]), projects: memo1, onOpen: callback7, onMore: callback14, onShowLess: callback4 };
      intl7 = tmp(1113).intl;
      items27[3] = tmp87(ref2, obj22);
      items27[4] = tmp76Result2;
      const obj25 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", style: tmp8.sectionTitle, children: intl8.string(_modDef4443.sJEboV) };
      const Text5 = tmp(5826).Text;
      intl8 = tmp(1113).intl;
      const items29 = [tmp87(Text5, obj25), ];
      const obj26 = { inspirations: memo3, onCopyPrompt: tmp95 };
      tmp95 = undefined;
      const tmp9Result = ConjureHomeFeaturedProjectsDefault;
      if (result) {
        tmp95 = callback10;
      }
      items29[1] = tmp87(tmp9Result, obj26);
      class ConjureProjectListTsx2 {
        constructor() {
          const obj = { paddingBottom: _undefined.get() };
          return obj;
        }
      }
      items30 = [first1(tmp88, obj10), ];
      const obj27 = { style: items31, pointerEvents: "none" };
      items31 = [tmp20.scrollDivider, animatedStyle2];
      items30[1] = tmp87(_modDef1659.View, obj27);
      items23[1] = first1(View, obj9);
      const obj28 = { style: items32, pointerEvents: "none", children: tmp96 };
      items32 = [tmp8.bottomStack, animatedStyle1];
      const View2 = _modDef1659.View;
      const obj29 = { scrimBase: gradientValue };
      class ConjureProjectListTsx3 {
        constructor() {
          const obj = { paddingBottom: Math.max(_undefined.get(), c1 + c2) };
          return obj;
        }
      }
      tmp96[0] = tmp87(tmp(13332).ChatInputScrimGradient, obj29);
      const obj30 = { style: tmp20.scrimSpacer };
      tmp96[1] = tmp87(ref, obj30);
      items23[2] = first1(View2, obj28);
      let tmp87Result6 = null;
      if (tmp60) {
        const obj31 = { style: shared.absoluteFill, entering: tmp(1659).FadeIn, exiting: tmp(1659).FadeOut, children: tmp87(tmp(5810).Backdrop, obj32) };
        const View3 = _modDef1659.View;
        obj32 = { onDismiss: callback9 };
        tmp87Result6 = tmp87(View3, obj31);
      }
      items23[3] = tmp87Result6;
      const obj33 = { style: items33, children: items35 };
      items33 = [tmp8.bottomStack, animatedStyle1];
      const obj34 = { onLayout: callback, children: tmp83Result2 };
      tmp83Result2 = null;
      const View4 = _modDef1659.View;
      if (result) {
        let tmp87Result7 = null;
        const tmp100 = closure_14;
        if (null != createError) {
          const obj35 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp8.error, children: createError };
          tmp87Result7 = tmp87(tmp(5826).Text, obj35);
        }
        const obj36 = { children: items34 };
        items34 = [tmp87Result7, ];
        const obj37 = { projectId: tmp(19620).CONJURE_HOME_DRAFT_KEY, canSend: true, running: false, onSendFiles: handleSend, sending, ref: ref2, onFocusChange: tmp61, placeholder: intl9.string(_modDef4443.EuZPev), stackedAccessory: tmp87(ref, obj38) };
        const tmp9Result3 = ConjureNativeComposerDefault;
        intl9 = tmp(1113).intl;
        obj38 = { style: tmp8.composerAccessory, children: tmp87(tmp9Result4, obj39) };
        obj39 = { IconComponent: tmp(17175).FiltersHorizontalIcon, onPress: callback12, disabled: sending, accessibilityLabel: intl10.string(_modDef4443["k2JN/p"]) };
        tmp9Result4 = ChatInputActionButtonDefault;
        intl10 = tmp(1113).intl;
        items34[1] = tmp87(tmp9Result3, obj37);
        tmp83Result2 = tmp83(tmp100, obj36);
      }
      items35 = [tmp87(ref, obj34), ];
      let tmp87Result8 = null;
      if (result) {
        const obj40 = { variant: "footnote/normal", color: "text-muted", style: tmp20.disclaimer, onLayout: callback1, children: intl11.string(_modDef4443.hebdhA) };
        const Text6 = tmp(5826).Text;
        intl11 = tmp(1113).intl;
        tmp87Result8 = tmp87(Text6, obj40);
      }
      items35[1] = tmp87Result8;
      items23[4] = first1(View4, obj33);
      return first1(ref, obj8);
    }
  }
  let tmp74 = tmp48;
  if (!tmp74) {
    let str = "success";
    tmp74 = "success" === fetchState;
  }
  tmp76Result2 = null;
  if (!tmp74) {
    const obj41 = { style: tmp8.listState, children: tmp76Result };
    const tmp77 = ref;
    if ("error" === fetchState) {
      const obj42 = { children: items36 };
      const obj43 = { variant: "body-md/normal", color: "text-muted", children: intl.string(_modDef4443.DJAPMO) };
      const Text = tmp(5826).Text;
      intl = tmp(1113).intl;
      items36 = [ref1(Text, obj43), ];
      const obj44 = {
        variant: "secondary",
        size: "sm",
        text: intl2.string(_modDef4443["WFJ/vb"]),
        onPress() {
              const obj = ConjureActionCreators;
              return obj.listGuildProjects(guildId);
            }
      };
      const Button = tmp(5840).Button;
      intl2 = tmp(1113).intl;
      items36[1] = ref1(Button, obj44);
      tmp76Result = first1(closure_14, obj42);
    } else {
      tmp76Result = tmp76(tmp(6766).ActivityIndicator, {});
    }
    tmp76Result2 = tmp76(tmp77, obj41);
  }
};
