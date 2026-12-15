// Module ID: 19308
// Function ID: 19309
// Name: conjureChatMoreSections
// Dependencies: [5486, 1113, 4443, 10821, 12965, 19309, 14006, 9340, 7885, 6044, 11077, 7403, 10892, 9157, 6037, 19311, 12525, 18044, 14009, 11555, 7048, 19211, 19305, 19314, 6042, 2]
// Exports: conjureChatMoreSections

// Module 19308 (conjureChatMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import conjureProjectMute from "conjureProjectMute" /* 7885 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 19211 */;
import conjureProjectActions from "conjureProjectActions" /* 19311 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19314 */;
import size from "module_2" /* 2 */;

let isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureChatMoreSections.tsx");

export function conjureChatMoreSections(project) {
  let annotate;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl2;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let muted;
  let onConnectTool;
  let onDebug;
  let onHistory;
  let onMakeCopy;
  let onMove;
  let onOpenSettings;
  let onRefresh;
  let onShare;
  let preview;
  let stringResult;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ annotate, onOpenSettings, onShare, onRefresh, onMakeCopy, onDebug, onConnectTool, preview } = project);
  isProjectOwner = undefined;
  ({ muted, onHistory, onMove } = project);
  const tmp = isProjectOwner(project);
  const items = [];
  if (null != onOpenSettings) {
    let obj = { kind: "action", key: "settings", label: intl.string(removeTarget(preview[2]).I2XSKe), IconComponent: project(preview[3]).SettingsIcon, onPress: onOpenSettings };
    const push = items.push;
    intl = project(preview[1]).intl;
    push(obj);
  }
  if (null != onShare) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "share", label: intl2.string(project(preview[1]).t.RDE0Sc), IconComponent: project(preview[4]).ShareIcon, onPress: onShare };
    intl2 = project(preview[1]).intl;
    push2(obj2);
  }
  if (null != annotate) {
    const entry = { kind: "switch", key: "annotate", label: intl17.string(removeTarget(preview[2])["6GOFLB"]), IconComponent: project(preview[5]).ExperimentalDirectSelectIcon, value: null, disabled: null, subLabel: stringResult, closesOnEnable: true, onValueChange: annotate.onToggle };
    const push15 = items.push;
    intl17 = project(preview[1]).intl;
    ({ active: obj18.value, busy: obj18.disabled } = annotate);
    stringResult = undefined;
    const tmp31 = project;
    const tmp33 = removeTarget;
    if (annotate.busy) {
      const intl3 = tmp31(tmp32[1]).intl;
      stringResult = intl3.string(tmp33(tmp32[2]).bcdhe6);
    }
    push15(entry);
  }
  if (null != onRefresh) {
    const push3 = items.push;
    const obj3 = { kind: "action", key: "refresh", label: intl4.string(removeTarget(preview[2])["p4B/7M"]), IconComponent: project(preview[6]).RefreshIcon, onPress: onRefresh };
    intl4 = project(preview[1]).intl;
    push3(obj3);
  }
  const entry1 = {
    kind: "switch",
    key: "notifications",
    label: intl5.string(project(preview[1]).t.HcoRu0),
    IconComponent: project(preview[7]).BellIcon,
    value: !muted,
    onValueChange(arg0) {
      const obj = conjureProjectMute;
      return obj.setConjureProjectMuted(project.id, !arg0);
    }
  };
  const push4 = items.push;
  intl5 = project(preview[1]).intl;
  const obj4 = { kind: "action", key: "history", label: intl6.string(removeTarget(preview[2])["3hIVou"]), IconComponent: project(preview[9]).ClockIcon, onPress: onHistory };
  intl6 = project(preview[1]).intl;
  push4(entry1, obj4);
  let items1;
  if (preview != null) {
    items1 = preview.items;
  }
  if (items1 == null) {
    items1 = [];
  }
  const items2 = [];
  const mapped = items1.map((kind, index) => {
    let KeyIcon;
    let closure_0 = kind;
    let obj = {
      kind: "action",
      key: "preview-" + kind.kind + "-" + index,
      label: kind.label,
      IconComponent: KeyIcon,
      onPress() {
        let onPressResult;
        const obj = preview;
        if (preview != null) {
          onPressResult = obj.onPress(kind);
        }
        return onPressResult;
      }
    };
    if ("refresh" === kind.kind) {
      KeyIcon = project(preview[10]).RetryIcon;
    } else {
      KeyIcon = project(preview[11]).KeyIcon;
    }
    return obj;
  });
  if (null != onMakeCopy) {
    const push5 = items2.push;
    const obj5 = { kind: "action", key: "make-copy", label: intl7.string(removeTarget(preview[2]).XWgAfc), IconComponent: project(preview[12]).PaperPlusIcon, onPress: onMakeCopy };
    intl7 = tmp15(tmp16[1]).intl;
    push5(obj5);
  }
  if (tmp) {
    const push6 = items2.push;
    const obj6 = { kind: "action", key: "move", label: intl8.string(removeTarget(preview[2]).J9OF2X), IconComponent: project(preview[13]).ArrowAngleRightUpIcon, onPress: onMove };
    intl8 = tmp15(tmp16[1]).intl;
    push6(obj6);
  }
  const push7 = items2.push;
  const obj7 = {
    kind: "action",
    key: "export",
    label: intl9.string(removeTarget(preview[2]).WsEEP7),
    IconComponent: project(preview[14]).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project);
    }
  };
  intl9 = tmp15(tmp16[1]).intl;
  push7(obj7);
  if (tmp) {
    const push8 = items2.push;
    const obj8 = {
      kind: "action",
      key: "import",
      label: intl10.string(removeTarget(preview[2]).rWGY3e),
      IconComponent: project(preview[16]).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project);
        }
    };
    intl10 = tmp15(tmp16[1]).intl;
    push8(obj8);
  }
  const items3 = [];
  if (null != onDebug) {
    const push9 = items3.push;
    const obj9 = { kind: "action", key: "debug", label: intl11.string(removeTarget(preview[2])["Q4FN+H"]), IconComponent: project(preview[17]).BugIcon, onPress: onDebug };
    intl11 = tmp15(tmp16[1]).intl;
    push9(obj9);
  }
  if (null != onConnectTool) {
    const push10 = items3.push;
    const obj10 = { kind: "action", key: "connect-tool", label: intl12.string(removeTarget(preview[2]).yOIql5), IconComponent: project(preview[18]).LinkPlusIcon, onPress: onConnectTool };
    intl12 = tmp15(tmp16[1]).intl;
    push10(obj10);
  }
  const push11 = items3.push;
  const obj11 = {
    kind: "action",
    key: "copy-project-id",
    label: intl13.string(removeTarget(preview[2])["nm/zuU"]),
    IconComponent: project(preview[19]).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl13 = tmp15(tmp16[1]).intl;
  push11(obj11);
  const tmp15Result = project(preview[15]);
  if (tmp15Result.canUnpublishConjureUserApp(project)) {
    const push12 = items3.push;
    const obj12 = {
      kind: "action",
      key: "unpublish",
      label: intl14.string(removeTarget(preview[2]).jYAR58),
      IconComponent: project(preview[20]).EyeSlashIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl14 = tmp15(tmp16[1]).intl;
    push12(obj12);
  }
  const tmp15Result2 = project(preview[22]);
  const result = tmp15Result2.conjureAdminUnpublishTarget(project, removeTarget);
  isProjectOwner = result;
  if (null != result) {
    const push13 = items3.push;
    const obj13 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl15.string(removeTarget(preview[2]).mS61Dm),
      IconComponent: project(preview[20]).EyeSlashIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl15 = tmp15(tmp16[1]).intl;
    push13(obj13);
  }
  if (tmp) {
    const push14 = items3.push;
    const obj14 = {
      kind: "action",
      key: "delete",
      label: intl16.string(project(preview[1]).t.oyYWHE),
      IconComponent: project(preview[24]).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl16 = tmp15(tmp16[1]).intl;
    push14(obj14);
  }
  const items4 = [items, mapped, items2, items3];
  return items4.filter((item) => item.length > 0);
}
