// Module ID: 19311
// Function ID: 19312
// Name: conjureProjectActions
// Dependencies: [5, 1389, 7928, 7891, 5486, 19312, 6016, 5752, 1113, 4443, 19313, 7765, 6017, 6035, 12616, 19314, 7878, 9340, 10983, 7885, 10892, 9157, 6037, 12525, 11555, 10821, 7048, 19211, 19305, 6042, 2]
// Exports: canUnpublishConjureUserApp, copyConjureProjectId, exportConjureProject, importConjureProject, loadConjureProjectActions

// Module 19311 (conjureProjectActions)
import intl11 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6017 */;
import CopyIcon from "CopyIcon" /* 6035 */;
import ClipboardUtils from "ClipboardUtils" /* 7765 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7878 */;
import conjureRemoveApp from "conjureRemoveApp" /* 12616 */;
import openConjureRemoveAppAlertDefault from "openConjureRemoveAppAlert" /* 19314 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserStore from "UserStore" /* 1389 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7928 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7891 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, currentUser, isAccessRefused;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let unpackModuleId;
function importIntoProject() {
  return closure_1_12(...arguments);
}
let obj = function _importIntoProject() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    const name = arg0;
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let intl;
      let intl2;
      let intl3;
      let obj8;
      if (c5 === 2) {
        c5 = 3;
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
        try {
          let closure_4;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = undefined;
              closure_3 = undefined;
              closure_4 = undefined;
              let obj5 = require("ConjureArchivePicker");
              c4 = 1;
              c5 = 1;
              let obj4 = { value: obj5.pickConjureArchive(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            let obj6 = { value, done: true };
            return obj6;
          } else {
            closure_2 = value;
            if (null != closure_2) {
              const obj9 = closure_131_0(closure_131_2[5]);
              closure_4 = obj9.describeConjureArchiveRejection(closure_2);
              if (null == closure_4) {
                let tmp11 = closure_2;
                const obj7 = {
                  key: "ConjureImportOverwrite",
                  title: intl.formatToPlainString(closure_131_1(closure_131_2[9])["Gm+u1+"], obj8),
                  content: intl2.string(closure_131_1(closure_131_2[9]).M7H3sJ),
                  confirmText: intl3.string(closure_131_1(closure_131_2[9]).gFHykw),
                  onConfirm() {
                              return closure_1_3(...arguments);
                            }
                };
                const showConfirmModal = closure_131_0(closure_131_2[7]).showConfirmModal;
                closure_131_0(closure_131_2[7]);
                intl = closure_131_0(closure_131_2[8]).intl;
                const tmp22 = closure_131_2;
                obj8 = { name: name.name };
                intl2 = closure_131_0(closure_131_2[8]).intl;
                intl3 = closure_131_0(closure_131_2[8]).intl;
                closure_3 = closure_131_3(async (arg0, value) => {
                  let closure_0;
                  let obj3;
                  if (c5 === 2) {
                    c5 = 3;
                    throw new TypeError("Generator functions may not be called on executing generators");
                  } else if (tmp3 === 3) {
                    if (arg0 === 1) {
                      throw value;
                    } else if (arg0 === 2) {
                      const obj4 = { value, done: true };
                      return obj4;
                    } else {
                      return { value: "JSON", done: "JSON" };
                    }
                  } else {
                    let c3;
                    try {
                      c5 = 2;
                      if (0 === c4) {
                        if (arg0 === 1) {
                          c5 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c5 = 3;
                          const obj5 = { value, done: true };
                          return obj5;
                        } else {
                          closure_1 = tmp;
                          id = tmp4;
                          if (closure_2_1 != null) {
                            closure_2_1();
                          }
                          c3 = 1;
                          c4 = 2;
                          c5 = 1;
                          const obj6 = { value: obj3.importProjectArchive(id.id, tmp.bytes, tmp.name), done: false };
                          obj3 = id(closure_2[10]);
                          return obj6;
                        }
                      } else {
                        if (1 === c4) {
                          c3 = 0;
                          id = closure_2;
                          const presentError = id(closure_2[6]).presentError;
                          const tmp11 = id(closure_2[6]);
                          const obj2 = id(closure_2[10]);
                          presentError(obj2.describeImportFailure(id));
                        } else if (arg0 === 1) {
                          c5 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c3 = 0;
                          c5 = 3;
                          obj = { value, done: true };
                          return obj;
                        } else {
                          c3 = 0;
                        }
                        c5 = 3;
                        return { value: "JSON", done: "JSON" };
                      }
                    } catch (tmp22) {
                      closure_2 = tmp22;
                      if (0 === c3) {
                        c5 = 3;
                        throw tmp22;
                      } else {
                        c4 = 1;
                      }
                    }
                  }
                });
                showConfirmModal(obj7);
              } else {
                obj = closure_131_0(closure_131_2[6]);
                obj.presentError(closure_4);
              }
            }
            c5 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp33) {
          c5 = 3;
          throw tmp33;
        }
      }
    })();
  });
  return obj(...arguments);
};
function deleteConjureProject(project, removeTarget) {
  let intl;
  let intl2;
  let intl3;
  let obj3;
  _require = project;
  if (null == removeTarget) {
    const obj2 = {
      key: "ConjureProjectDelete",
      title: intl.formatToPlainString(_modDef4443.CJBhb2, obj3),
      content: intl2.string(_modDef4443["0OmrVn"]),
      confirmText: intl3.string(require("intl").t.oyYWHE),
      onConfirm() {
          obj = ConjureActionCreators;
          const result = obj.deleteProjectInBackground(project.id, () => {
            const presentError = project(closure_1_2[6]).presentError;
            project(closure_1_2[6]);
            const intl = project(closure_1_2[8]).intl;
            return presentError(intl.string(closure_1_1(closure_1_2[9])["0XDHob"]));
          });
        }
    };
    const showConfirmModal = require("AlertModal").showConfirmModal;
    require("AlertModal");
    intl = require("intl").intl;
    obj3 = { name: project.name };
    intl2 = require("intl").intl;
    intl3 = require("intl").intl;
    showConfirmModal(obj2);
  } else {
    obj = { project, target: removeTarget, action: "delete" };
    openConjureRemoveAppAlertDefault(obj);
  }
}
obj = function _loadConjureProjectActions() {
  obj = _asyncToGenerator(async (arg0) => {
    let c3;
    let c4;
    let closure_1;
    let obj2;
    function conjureProjectActions(project) {
      let BellSlashIcon;
      let closure_3;
      let intl10;
      let intl2;
      let intl3;
      let intl4;
      let intl5;
      let intl6;
      let intl7;
      let intl8;
      let intl9;
      let onMove;
      let onOpenSettings;
      let onRemix;
      let s9rCuH;
      let target;
      let tmp8;
      project = project.project;
      const muted = project.muted;
      const removeTarget = project.removeTarget;
      ({ openChat: closure_3, onOpenSettings } = project);
      currentUser = undefined;
      ({ onRemix, onMove } = project);
      const tmp = closure_11;
      const tmp2 = closure_11(project);
      const items = [];
      const push = items.push;
      let intl = project(removeTarget[8]).intl;
      const string = intl.string;
      const tmp6 = muted(removeTarget[9]);
      if (muted) {
        s9rCuH = tmp6.s9rCuH;
        tmp8 = tmp5;
      } else {
        s9rCuH = tmp6["a+i/As"];
        tmp8 = tmp5;
      }
      obj = {
        label: string(s9rCuH),
        IconComponent: BellSlashIcon,
        action() {
          obj = closure_2_0(closure_2_2[19]);
          return obj.setConjureProjectMuted(project.id, !muted);
        }
      };
      if (muted) {
        BellSlashIcon = tmp3(tmp4[17]).BellIcon;
      } else {
        BellSlashIcon = tmp3(tmp4[18]).BellSlashIcon;
      }
      push(obj);
      if (closure_10(project)) {
        let obj2 = { label: intl2.string(tmp8(tmp4[9]).XWgAfc), IconComponent: project(tmp4[20]).PaperPlusIcon, action: onRemix };
        const push2 = items.push;
        intl2 = tmp3(tmp4[8]).intl;
        push2(obj2);
      }
      if (tmp2) {
        const push3 = items.push;
        const obj3 = { label: intl3.string(tmp8(removeTarget[9]).J9OF2X), IconComponent: project(removeTarget[21]).ArrowAngleRightUpIcon, action: onMove };
        intl3 = tmp3(tmp4[8]).intl;
        push3(obj3);
      }
      const push4 = items.push;
      const obj4 = {
        label: intl4.string(tmp8(removeTarget[9]).WsEEP7),
        IconComponent: project(removeTarget[22]).DownloadIcon,
        action() {
          if (closure_3 != null) {
            tmp2();
          }
          closure_2_5(project.id);
          const id = tmp.id;
          const intl = closure_2_0(closure_2_2[8]).intl;
          closure_2_6(id, intl.string(closure_2_1(closure_2_2[9]).oU20rd));
        }
      };
      intl4 = tmp3(tmp4[8]).intl;
      push4(obj4);
      if (tmp2) {
        const push5 = items.push;
        const obj5 = {
          label: intl5.string(tmp8(removeTarget[9]).rWGY3e),
          IconComponent: project(removeTarget[23]).FileUpIcon,
          action() {
              const promise = importIntoProject(project, closure_3);
              promise.catch(() => {
                const presentError = project(removeTarget[6]).presentError;
                project(removeTarget[6]);
                const intl = project(removeTarget[8]).intl;
                presentError(intl.string(muted(removeTarget[9])["Q+l4Hv"]));
              });
            }
        };
        intl5 = tmp3(tmp4[8]).intl;
        push5(obj5);
      }
      const push6 = items.push;
      const obj6 = {
        label: intl6.string(tmp8(removeTarget[9])["nm/zuU"]),
        IconComponent: project(removeTarget[24]).IdIcon,
        action() {
          let intl;
          obj = closure_2_0(closure_2_2[11]);
          obj.copy(project.id);
          const obj2 = { text: intl.string(closure_2_1(closure_2_2[9]).CmfaZG), icon: closure_2_0(closure_2_2[13]).CopyIcon };
          const open = closure_2_1(closure_2_2[12]).open;
          closure_2_1(closure_2_2[12]);
          intl = closure_2_0(closure_2_2[8]).intl;
          open("CONJURE_PROJECT_ID_COPIED", obj2);
        }
      };
      intl6 = tmp3(tmp4[8]).intl;
      push6(obj6);
      let tmp15 = closure_9(project) && null != onOpenSettings;
      if (tmp15) {
        isAccessRefused = isAccessRefused.isAccessRefused;
        let id = project.id;
        currentUser = currentUser.getCurrentUser();
        let id1;
        if (currentUser != null) {
          id1 = currentUser.id;
        }
        tmp15 = !isAccessRefused(id, id1);
      }
      if (tmp15) {
        const push7 = items.push;
        const obj7 = { label: intl7.string(tmp8(removeTarget[9]).FzfmQ8), IconComponent: project(removeTarget[25]).SettingsIcon, action: onOpenSettings };
        intl7 = tmp3(tmp4[8]).intl;
        push7(obj7);
      }
      let result1 = tmp(project);
      if (result1) {
        const tmp3Result = project(removeTarget[14]);
        result1 = tmp3Result.isPublishedConjureUserApp(project, publishStatus.getPublishStatus(project.id));
      }
      if (result1) {
        const push8 = items.push;
        const obj8 = {
          label: intl8.string(tmp8(removeTarget[9]).jYAR58),
          IconComponent: project(removeTarget[26]).EyeSlashIcon,
          destructive: true,
          action() {
              return closure_2_1(closure_2_2[27])(project);
            }
        };
        intl8 = tmp3(tmp4[8]).intl;
        push8(obj8);
      }
      const tmp3Result2 = project(removeTarget[28]);
      const result = tmp3Result2.conjureAdminUnpublishTarget(project, removeTarget);
      currentUser = result;
      if (null != result) {
        const push9 = items.push;
        const obj9 = {
          label: intl9.string(tmp8(removeTarget[9]).mS61Dm),
          IconComponent: project(removeTarget[26]).EyeSlashIcon,
          destructive: true,
          action() {
              obj = { project, target, action: "remove" };
              return closure_2_1(closure_2_2[15])(obj);
            }
        };
        intl9 = tmp3(tmp4[8]).intl;
        push9(obj9);
      }
      if (tmp2) {
        const push10 = items.push;
        const obj10 = {
          label: intl10.string(project(removeTarget[8]).t.oyYWHE),
          IconComponent: project(removeTarget[29]).TrashIcon,
          destructive: true,
          action() {
              closure_2_13(project, removeTarget);
            }
        };
        intl10 = tmp3(tmp4[8]).intl;
        push10(obj10);
      }
      return items;
    }
    let closure_0 = arg0;
    let c2 = 0;
    let obj5 = require("conjureAdminUnpublish");
    await obj5.loadConjureAdminUnpublishLookup(closure_0.project);
    obj = { removeTarget: obj2.readConjureRemoveTarget(closure_0.project) };
    const merged = Object.assign(closure_0);
    obj2 = closure_130_0(closure_130_2[14]);
    return conjureProjectActions(obj);
  });
  return obj(...arguments);
};
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ ensureConnection: hasOwnProperty, sendUserMessage: metroRequire } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
({ canPublishProject: c9, canRemixProject: c10, isProjectOwner: unpackModuleId } = ConjureProjectStore);
let result = size.fileFinishedImporting("modules/conjure/projects/native/conjureProjectActions.tsx");

export function exportConjureProject(project, fn) {
  if (fn != null) {
    fn();
  }
  hasOwnProperty(project.id);
  const id = project.id;
  const intl = intl11.intl;
  metroRequire(id, intl.string(_modDef4443.oU20rd));
}
export function importConjureProject(project, arg1) {
  const promise = importIntoProject(project, arg1);
  promise.catch(() => {
    const presentError = project(removeTarget[6]).presentError;
    project(removeTarget[6]);
    const intl = project(removeTarget[8]).intl;
    presentError(intl.string(muted(removeTarget[9])["Q+l4Hv"]));
  });
}
export function copyConjureProjectId(project) {
  let intl;
  obj = ClipboardUtils;
  obj.copy(project.id);
  const obj2 = { text: intl.string(_modDef4443.CmfaZG), icon: CopyIcon.CopyIcon };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  intl = intl11.intl;
  open("CONJURE_PROJECT_ID_COPIED", obj2);
}
export function canUnpublishConjureUserApp(project) {
  let result = unpackModuleId(project);
  if (result) {
    obj = conjureRemoveApp;
    result = obj.isPublishedConjureUserApp(project, ConjurePublishStatusStore.getPublishStatus(project.id));
  }
  return result;
}
export { deleteConjureProject };
export function loadConjureProjectActions() {
  return obj(...arguments);
}
