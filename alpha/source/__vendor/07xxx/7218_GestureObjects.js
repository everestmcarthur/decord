// Module ID: 7218
// Function ID: 7219
// Name: GestureObjects
// Dependencies: [7219, 7220, 7221, 7222, 7223, 7224, 7225, 7226, 7227, 7130, 7107]

// Module 7218 (GestureObjects)
import ComposedGesture from "ComposedGesture" /* 7107 */;
import hoverGestureHandlerProps from "hoverGestureHandlerProps" /* 7130 */;
import TapGesture from "TapGesture" /* 7219 */;
import PanGesture from "PanGesture" /* 7220 */;
import PinchGesture from "PinchGesture" /* 7221 */;
import RotationGesture from "RotationGesture" /* 7222 */;
import FlingGesture from "FlingGesture" /* 7223 */;
import LongPressGesture from "LongPressGesture" /* 7224 */;
import ForceTouchGesture from "ForceTouchGesture" /* 7225 */;
import NativeGesture from "NativeGesture" /* 7226 */;
import ManualGesture from "ManualGesture" /* 7227 */;


export const GestureObjects = {
  Tap() {
    const tapGesture = new TapGesture.TapGesture();
    return tapGesture;
  },
  Pan() {
    const panGesture = new PanGesture.PanGesture();
    return panGesture;
  },
  Pinch() {
    const pinchGesture = new PinchGesture.PinchGesture();
    return pinchGesture;
  },
  Rotation() {
    const rotationGesture = new RotationGesture.RotationGesture();
    return rotationGesture;
  },
  Fling() {
    const flingGesture = new FlingGesture.FlingGesture();
    return flingGesture;
  },
  LongPress() {
    const longPressGesture = new LongPressGesture.LongPressGesture();
    return longPressGesture;
  },
  ForceTouch() {
    const forceTouchGesture = new ForceTouchGesture.ForceTouchGesture();
    return forceTouchGesture;
  },
  Native() {
    const nativeGesture = new NativeGesture.NativeGesture();
    return nativeGesture;
  },
  Manual() {
    const manualGesture = new ManualGesture.ManualGesture();
    return manualGesture;
  },
  Hover() {
    const hoverGesture = new hoverGestureHandlerProps.HoverGesture();
    return hoverGesture;
  },
  Race() {
    const items = [...arguments];
    return ComposedGesture.ComposedGesture(...items);
  },
  Simultaneous() {
    const items = [...arguments];
    return ComposedGesture.SimultaneousGesture(...items);
  },
  Exclusive() {
    const items = [...arguments];
    return ComposedGesture.ExclusiveGesture(...items);
  }
};
