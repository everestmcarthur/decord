// Module ID: 7104
// Function ID: 7105
// Name: GestureDetector
// Dependencies: [21, 7105, 7107, 7108, 7111, 7146]
// Exports: GestureDetector

// Module 7104 (GestureDetector)
import Fragment from "Fragment" /* 21 */;
import _mod7105 from "module_7105" /* 7105 */;
import ComposedGesture from "ComposedGesture" /* 7107 */;
import Gesture from "Gesture" /* 7108 */;

const jsx = Fragment.jsx;

export function GestureDetector(gesture) {
  const obj = _mod7105;
  obj.useEnsureGestureHandlerRootView();
  if (!(gesture.gesture instanceof ComposedGesture.ComposedGesture)) {
    let tmp8;
    if (!(gesture.gesture instanceof Gesture.BaseGesture)) {
      const NativeDetector = tmp(7146).NativeDetector;
      const merged = Object.assign(gesture);
      tmp8 = <NativeDetector />;
    }
    return tmp8;
  }
  const GestureDetector = tmp(7111).GestureDetector;
  const merged1 = Object.assign(gesture);
  tmp8 = <GestureDetector />;
}
