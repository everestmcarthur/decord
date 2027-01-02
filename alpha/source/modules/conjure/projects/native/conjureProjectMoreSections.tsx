// Module ID: 19094
// Function ID: 19095
// Name: conjureProjectMoreSections
// Dependencies: [5552, 1114, 4499, 9282, 8141, 11507, 15222, 11046, 10950, 13102, 9467, 7999, 7150, 11021, 6137, 19095, 11500, 6144, 12114, 18525, 7505, 7146, 11185, 19093, 19096, 6142, 2]
// Exports: conjureProjectMoreSections

// Module 19094 (conjureProjectMoreSections)
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import conjureProjectMute from "conjureProjectMute" /* 7999 */;
import openConjureUnpublishUserAppAlertDefault from "openConjureUnpublishUserAppAlert" /* 11185 */;
import conjureProjectActions from "conjureProjectActions" /* 19095 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19096 */;
import size from "module_2" /* 2 */;

const isProjectOwner = ConjureProjectStore.isProjectOwner;
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectMoreSections.tsx");

export function conjureProjectMoreSections(project) {
  let StopIcon;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl21;
  let intl22;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let muted;
  let onDebug;
  let onDismiss;
  let onHistory;
  let onMakeCopy;
  let onMove;
  let onOpenBotDm;
  let onOpenChannel;
  let onOpenSettings;
  let onShare;
  let pausePreview;
  let preview;
  let soundToggle;
  let target;
  project = project.project;
  const removeTarget = project.removeTarget;
  ({ onOpenSettings, onShare, pausePreview, onOpenChannel, onOpenBotDm, soundToggle, onDismiss, onHistory, openChat: dependencyMap, onMakeCopy, onDebug, preview } = project);
  const railPin = project.railPin;
  let items3;
  let c5;
  ({ muted, onMove } = project);
  const tmp = preview(project);
  const items = [];
  if (null != onOpenChannel) {
    let obj = { kind: "action", key: "open-channel", label: intl.string(removeTarget(4499).BNaTA3), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: onOpenChannel };
    const push = items.push;
    intl = project(1114).intl;
    push(obj);
  }
  if (null != onOpenBotDm) {
    const push2 = items.push;
    const obj2 = { kind: "action", key: "open-bot-dm", label: intl2.string(removeTarget(4499).gkplUn), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: onOpenBotDm };
    intl2 = project(1114).intl;
    push2(obj2);
  }
  if (null != soundToggle) {
    const obj4 = { kind: "action", key: "toggle-sound", label: null, IconComponent: null, onPress: null };
    ({ label: obj3.label, IconComponent: obj3.IconComponent, onPress: obj3.onPress } = soundToggle);
    items.push(obj4);
  }
  if (null != pausePreview) {
    const push18 = items.push;
    const intl23 = project(1114).intl;
    const string = intl23.string;
    const paused = pausePreview.paused;
    const tmp53 = removeTarget(4499);
    const obj5 = { kind: "action", key: "toggle-pause", label: string(paused ? tmp53.ShwYoc : tmp53.lrbh2R), IconComponent: StopIcon, onPress: pausePreview.onToggle };
    if (pausePreview.paused) {
      StopIcon = tmp50(8141).PlayIcon;
    } else {
      StopIcon = tmp50(11507).StopIcon;
    }
    push18(obj5);
  }
  const items1 = [];
  if (null != railPin) {
    const push19 = items1.push;
    if (railPin.pinned) {
      const obj6 = { kind: "action", key: "open-pinned-app", label: intl4.string(removeTarget(4499).g9lhyb), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: railPin.onOpen };
      intl4 = project(1114).intl;
      push19(obj6);
      const push3 = items1.push;
      const obj7 = { kind: "action", key: "unpin-from-rail", label: intl5.string(removeTarget(4499).fQk4Zq), IconComponent: project(15222).PinUprightSlashIcon, onPress: railPin.onUnpin };
      intl5 = project(1114).intl;
      push3(obj7);
    } else {
      const obj8 = { kind: "action", key: "pin-to-rail", label: intl3.string(removeTarget(4499).ACVCM1), IconComponent: project(11046).PinUprightIcon, onPress: railPin.onPin };
      intl3 = project(1114).intl;
      push19(obj8);
    }
  }
  if (null != onOpenSettings) {
    const push4 = items1.push;
    const obj9 = { kind: "action", key: "settings", label: intl6.string(removeTarget(4499).I2XSKe), IconComponent: project(10950).SettingsIcon, onPress: onOpenSettings };
    intl6 = project(1114).intl;
    push4(obj9);
  }
  if (null != onShare) {
    const push5 = items1.push;
    const obj10 = { kind: "action", key: "share", label: intl7.string(removeTarget(4499).lONy24), IconComponent: project(13102).ShareIcon, onPress: onShare };
    intl7 = project(1114).intl;
    push5(obj10);
  }
  const entry = {
    kind: "switch",
    key: "notifications",
    label: intl8.string(project(1114).t.HcoRu0),
    IconComponent: project(9467).BellIcon,
    value: !muted,
    onValueChange(arg0) {
      const obj = conjureProjectMute;
      return obj.setConjureProjectMuted(project.id, !arg0);
    }
  };
  const push6 = items1.push;
  intl8 = project(1114).intl;
  push6(entry);
  if (null != onDismiss) {
    const push7 = items1.push;
    const obj11 = { kind: "action", key: "dismiss", label: intl9.string(removeTarget(4499).jb4k95), IconComponent: project(7150).EyeSlashIcon, onPress: onDismiss };
    intl9 = tmp29(1114).intl;
    push7(obj11);
  }
  const items2 = [];
  if (null != onMakeCopy) {
    const push8 = items2.push;
    const obj12 = { kind: "action", key: "make-copy", label: intl10.string(removeTarget(4499).XWgAfc), IconComponent: project(11021).PaperPlusIcon, onPress: onMakeCopy };
    intl10 = tmp29(1114).intl;
    push8(obj12);
  }
  if (tmp) {
    const push9 = items2.push;
    const obj13 = { kind: "action", key: "move", label: intl11.string(removeTarget(4499).J9OF2X), IconComponent: project(9282).ArrowAngleRightUpIcon, onPress: onMove };
    intl11 = tmp29(1114).intl;
    push9(obj13);
  }
  const push10 = items2.push;
  const obj14 = {
    kind: "action",
    key: "export",
    label: intl12.string(removeTarget(4499).WsEEP7),
    IconComponent: project(6137).DownloadIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.exportConjureProject(project, dependencyMap);
    }
  };
  intl12 = tmp29(1114).intl;
  push10(obj14);
  if (tmp) {
    const push11 = items2.push;
    const obj15 = {
      kind: "action",
      key: "import",
      label: intl13.string(removeTarget(4499).rWGY3e),
      IconComponent: project(11500).FileUpIcon,
      onPress() {
          const obj = conjureProjectActions;
          return obj.importConjureProject(project, dependencyMap);
        }
    };
    intl13 = tmp29(1114).intl;
    push11(obj15);
  }
  if (null != onHistory) {
    const push12 = items2.push;
    const obj16 = { kind: "action", key: "history", label: intl14.string(removeTarget(4499)["3hIVou"]), IconComponent: project(6144).ClockIcon, onPress: onHistory };
    intl14 = tmp29(1114).intl;
    push12(obj16);
  }
  const obj17 = {
    kind: "action",
    key: "copy-project-id",
    label: intl15.string(removeTarget(4499)["nm/zuU"]),
    IconComponent: project(12114).IdIcon,
    onPress() {
      const obj = conjureProjectActions;
      return obj.copyConjureProjectId(project);
    }
  };
  intl15 = tmp29(1114).intl;
  items3 = [obj17];
  if (null != onDebug) {
    const push13 = items3.push;
    const obj18 = { kind: "action", key: "debug", label: intl16.string(removeTarget(4499)["Q4FN+H"]), IconComponent: project(18525).BugIcon, onPress: onDebug };
    intl16 = tmp29(1114).intl;
    push13(obj18);
  }
  let items4;
  if (preview != null) {
    items4 = preview.items;
  }
  if (items4 == null) {
    items4 = [];
  }
  const item = items4.forEach((kind, index) => {
    let closure_0 = kind;
    let obj = {
      kind: "action",
      key: "preview-" + kind.kind + "-" + index,
      label: kind.label,
      IconComponent: project(dependencyMap[20]).KeyIcon,
      onPress() {
        let onPressResult;
        const obj = preview;
        if (preview != null) {
          onPressResult = obj.onPress(kind);
        }
        return onPressResult;
      }
    };
    return items3.push(obj);
  });
  const items5 = [];
  const tmp29Result = project(19095);
  if (tmp29Result.canUnpublishConjureUserApp(project)) {
    const push14 = items5.push;
    const obj19 = {
      kind: "action",
      key: "unpublish",
      label: intl17.string(removeTarget(4499).jYAR58),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl17 = tmp29(1114).intl;
    push14(obj19);
  }
  const tmp45 = tmp && "guild" === project.install_scope;
  if (tmp45) {
    const push15 = items5.push;
    const obj20 = {
      kind: "action",
      key: "unpublish-owned-server-app",
      label: intl18.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          return openConjureUnpublishUserAppAlertDefault(project);
        }
    };
    intl18 = tmp29(1114).intl;
    push15(obj20);
  }
  const tmp29Result2 = project(19093);
  const result = tmp29Result2.conjureAdminUnpublishTarget(project, removeTarget);
  c5 = result;
  if (null != result) {
    const push16 = items5.push;
    const obj21 = {
      kind: "action",
      key: "unpublish-from-server",
      label: intl19.string(removeTarget(4499).mS61Dm),
      IconComponent: project(7146).CircleXIcon,
      destructive: true,
      onPress() {
          const obj = { project, target, action: "remove" };
          return openConjureRemoveAppAlertDefault(obj);
        }
    };
    intl19 = tmp29(1114).intl;
    push16(obj21);
  }
  if (tmp) {
    const push17 = items5.push;
    const obj22 = {
      kind: "action",
      key: "delete",
      label: intl20.string(project(1114).t.oyYWHE),
      IconComponent: project(6142).TrashIcon,
      destructive: true,
      onPress() {
          const obj = conjureProjectActions;
          return obj.deleteConjureProject(project, removeTarget);
        }
    };
    intl20 = tmp29(1114).intl;
    push17(obj22);
  }
  const obj23 = { key: "app", title: intl21.string(removeTarget(4499).Yzad8R), rows: items };
  intl21 = tmp29(1114).intl;
  const items6 = [obj23, { key: "general", rows: items1 }, , , ];
  const obj24 = { key: "project", title: intl22.string(removeTarget(4499).JyQ6va), rows: items2 };
  intl22 = tmp29(1114).intl;
  items6[2] = obj24;
  items6[3] = { key: "dev", rows: items3 };
  items6[4] = { key: "manage", rows: items5 };
  return items6.filter((rows) => rows.rows.length > 0);
}
