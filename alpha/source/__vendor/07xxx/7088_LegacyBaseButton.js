// Module ID: 7088
// Function ID: 7089
// Name: LegacyBaseButton
// Dependencies: [7089, 7096, 7211, 7213, 7214, 7216, 7228, 7229, 7235, 7212, 7129, 7127, 7113, 7218, 7126, 7131, 7125, 7236, 7237, 7114, 7238, 7239, 7093]

// Module 7088 (LegacyBaseButton)
import State from "State" /* 7093 */;
import BaseButton from "BaseButton" /* 7096 */;
import baseGestureHandlerProps from "baseGestureHandlerProps" /* 7113 */;
import tapGestureHandlerProps from "tapGestureHandlerProps" /* 7114 */;
import panGestureHandlerProps from "panGestureHandlerProps" /* 7125 */;
import longPressGestureHandlerProps from "longPressGestureHandlerProps" /* 7126 */;
import forceTouchGestureHandlerProps from "forceTouchGestureHandlerProps" /* 7127 */;
import flingGestureHandlerProps from "flingGestureHandlerProps" /* 7129 */;
import nativeViewGestureHandlerProps from "nativeViewGestureHandlerProps" /* 7131 */;
import LegacyRawButton from "LegacyRawButton" /* 7211 */;
import createNativeWrapperDefault from "createNativeWrapper" /* 7212 */;
import LegacyRefreshControl from "LegacyRefreshControl" /* 7213 */;
import GestureHandlerRootViewDefault from "GestureHandlerRootView" /* 7214 */;
import _modDef7216 from "module_7216" /* 7216 */;
import GestureObjects from "GestureObjects" /* 7218 */;
import LegacyText from "LegacyText" /* 7228 */;
import _mod7229 from "module_7229" /* 7229 */;
import Directions from "Directions" /* 7235 */;
import createHandler from "createHandler" /* 7236 */;
import createHandler2 from "createHandler" /* 7237 */;
import HoverEffect from "HoverEffect" /* 7238 */;
import PointerType from "PointerType" /* 7239 */;
import initialize_mod from "initialize" /* 7089 */;

let initialize = initialize_mod;
initialize = initialize.initialize();
for (const key10017 in BaseButton) {
  exports[key10017] = BaseButton[key10017];
  continue;
}
const LegacyRawButton_export = LegacyRawButton.LegacyRawButton;
const LegacyRefreshControl_export = LegacyRefreshControl.LegacyRefreshControl;
const LegacyText_export = LegacyText.LegacyText;
const Directions_export = Directions.Directions;
const HoverEffect_export = HoverEffect.HoverEffect;
const PointerType_export = PointerType.PointerType;
const State_export = State.State;

export const LegacyBaseButton = LegacyRawButton.LegacyBaseButton;
export const LegacyBorderlessButton = LegacyRawButton.LegacyBorderlessButton;
export { LegacyRawButton_export as LegacyRawButton };
export const LegacyRectButton = LegacyRawButton.LegacyRectButton;
export const LegacyDrawerLayoutAndroid = LegacyRefreshControl.LegacyDrawerLayoutAndroid;
export const LegacyFlatList = LegacyRefreshControl.LegacyFlatList;
export { LegacyRefreshControl_export as LegacyRefreshControl };
export const LegacyScrollView = LegacyRefreshControl.LegacyScrollView;
export const LegacySwitch = LegacyRefreshControl.LegacySwitch;
export const LegacyTextInput = LegacyRefreshControl.LegacyTextInput;
export const GestureHandlerRootView = GestureHandlerRootViewDefault;
export const LegacyPressable = _modDef7216;
export { LegacyText_export as LegacyText };
export const TouchableHighlight = _mod7229.TouchableHighlight;
export const TouchableNativeFeedback = _mod7229.TouchableNativeFeedback;
export const TouchableOpacity = _mod7229.TouchableOpacity;
export const TouchableWithoutFeedback = _mod7229.TouchableWithoutFeedback;
export { Directions_export as Directions };
export const legacy_createNativeWrapper = createNativeWrapperDefault;
export const FlingGestureHandler = flingGestureHandlerProps.FlingGestureHandler;
export const ForceTouchGestureHandler = forceTouchGestureHandlerProps.ForceTouchGestureHandler;
export const MouseButton = baseGestureHandlerProps.MouseButton;
export const Gesture = GestureObjects.GestureObjects;
export const LongPressGestureHandler = longPressGestureHandlerProps.LongPressGestureHandler;
export const NativeViewGestureHandler = nativeViewGestureHandlerProps.NativeViewGestureHandler;
export const PanGestureHandler = panGestureHandlerProps.PanGestureHandler;
export const PinchGestureHandler = createHandler.PinchGestureHandler;
export const RotationGestureHandler = createHandler2.RotationGestureHandler;
export const TapGestureHandler = tapGestureHandlerProps.TapGestureHandler;
export { HoverEffect_export as HoverEffect };
export { PointerType_export as PointerType };
export { State_export as State };
