// Module ID: 19680
// Function ID: 19681
// Name: useEdgeOnlySwipeExit
// Dependencies: [19, 12304, 2]
// Exports: default

// Module 19680 (useEdgeOnlySwipeExit)
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_0, map, map1, set;

function removeFullSwipeZoneOwner(fullSwipeZoneY, SymbolResult) {
  const value = weakMap1.get(fullSwipeZoneY);
  const obj = weakMap1;
  if (null != value) {
    if (value.delete(SymbolResult)) {
      if (0 === value.size) {
        obj.delete(fullSwipeZoneY);
        const result = fullSwipeZoneY.set(null);
      } else {
        let tmp2 = null;
        const values = value.values();
        for (const item10018 of values) {
          tmp2 = item10018;
          continue;
        }
        const result1 = fullSwipeZoneY.set(tmp2);
      }
    }
  }
}
const weakMap = new WeakMap();
const weakMap1 = new WeakMap();
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useEdgeOnlySwipeExit.tsx");

export default function useEdgeOnlySwipeExit(arg0, minY) {
  let edgeSwipeOnly;
  let edgeSwipeOnly1;
  let fullSwipeZoneY;
  _require = arg0;
  let obj = edgeSwipeOnly1;
  const context = edgeSwipeOnly1.useContext(edgeSwipeOnly(fullSwipeZoneY[1]));
  edgeSwipeOnly = context.edgeSwipeOnly;
  fullSwipeZoneY = context.fullSwipeZoneY;
  const context1 = edgeSwipeOnly1.useContext(require("MainTabsNavigatorPanelContext").MainTabsChannelScreenStackContext);
  edgeSwipeOnly1 = undefined;
  if (context1 != null) {
    edgeSwipeOnly1 = context1.edgeSwipeOnly;
  }
  if (edgeSwipeOnly1 == null) {
    edgeSwipeOnly1 = null;
  }
  let fullSwipeZoneY1;
  if (context1 != null) {
    fullSwipeZoneY1 = context1.fullSwipeZoneY;
  }
  if (fullSwipeZoneY1 == null) {
    fullSwipeZoneY1 = null;
  }
  const items = [arg0, edgeSwipeOnly, edgeSwipeOnly1];
  const effect = obj.useEffect(function() {
    if (closure_0) {
      const tmp = globalThis;
      const _Symbol = Symbol;
      const SymbolResult = Symbol("edgeSwipeOnly");
      closure_0 = SymbolResult;
      const obj = edgeSwipeOnly;
      const obj2 = fullSwipeZoneY1;
      let value = fullSwipeZoneY1.get(edgeSwipeOnly);
      if (null == value) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        let tmp5 = set;
        let result = obj2.set(obj, set);
        value = set;
      }
      value.add(SymbolResult);
      let result1 = obj.set(true);
      const obj4 = edgeSwipeOnly1;
      if (null != edgeSwipeOnly1) {
        let value2 = obj2.get(obj4);
        if (null == value2) {
          const _Set2 = Set;
          const self3 = this;
          const self4 = this;
          const set1 = new Set();
          const result2 = obj2.set(obj4, set1);
          value2 = set1;
        }
        value2.add(SymbolResult);
        const result3 = obj4.set(true);
      }
      return () => {
        const value = weakMap.get(edgeSwipeOnly);
        const tmp2 = null != value && value.delete(tmp) && 0 === value.size;
        if (tmp2) {
          weakMap.delete(edgeSwipeOnly);
          const result = obj.set(false);
        }
        if (null != edgeSwipeOnly1) {
          const value2 = obj2.get(obj4);
          const tmp5 = null != value2 && value2.delete(tmp) && 0 === value2.size;
          if (tmp5) {
            weakMap.delete(edgeSwipeOnly1);
            const result1 = obj4.set(false);
          }
        }
      };
    }
  }, items);
  minY = undefined;
  if (minY != null) {
    minY = minY.minY;
  }
  let maxY;
  if (minY != null) {
    maxY = minY.maxY;
  }
  const items1 = [arg0, minY, maxY, fullSwipeZoneY, fullSwipeZoneY1];
  const effect1 = obj.useEffect(function() {
    let tmp2;
    let tmp = closure_0;
    if (tmp) {
      if (null != minY) {
        if (null != maxY) {
          const _Symbol = Symbol;
          const SymbolResult = Symbol("fullSwipeZone");
          closure_0 = SymbolResult;
          const obj = { minY: tmp2, maxY: tmp4 };
          let value = minY.get(fullSwipeZoneY);
          if (null == value) {
            const _Map = Map;
            const self = this;
            const self2 = this;
            map = new Map();
            const result = obj3.set(obj2, map);
            value = map;
          }
          value.delete(SymbolResult);
          const result1 = value.set(SymbolResult, obj);
          const result2 = obj2.set(obj);
          if (null != fullSwipeZoneY1) {
            let value2 = obj3.get(obj5);
            if (null == value2) {
              const _Map2 = Map;
              const self3 = this;
              const self4 = this;
              map1 = new Map();
              const result3 = obj3.set(obj5, map1);
              value2 = map1;
            }
            value2.delete(SymbolResult);
            const result4 = value2.set(SymbolResult, obj);
            const result5 = obj5.set(obj);
          }
          return () => {
            removeFullSwipeZoneOwner(fullSwipeZoneY, closure_0);
            const tmp = removeFullSwipeZoneOwner;
            const tmp2 = closure_0;
            if (null != fullSwipeZoneY1) {
              tmp(fullSwipeZoneY1, tmp2);
            }
          };
        }
      }
    }
  }, items1);
};
