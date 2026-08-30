import type { AppLanguage } from "../src/ipc";

const messages = {
  en: {
    "menu.about": "About pi-gui-zh",
    "menu.services": "Services",
    "menu.hide": "Hide pi-gui-zh",
    "menu.hideOthers": "Hide Others",
    "menu.showAll": "Show All",
    "menu.quit": "Quit pi-gui-zh",
    "menu.file": "File",
    "menu.newWindow": "New Window",
    "menu.openFolder": "Open Folder…",
    "menu.close": "Close Window",
    "menu.edit": "Edit",
    "menu.view": "View",
    "menu.window": "Window",
    "dialog.openWorkspace": "Open workspace folder",
    "dialog.attachFiles": "Attach files",
    "dialog.cancel": "Cancel",
    "dialog.ok": "OK",
    "notification.agentFinished": "Agent finished responding",
    "notification.needsInput": "Needs your input",
    "notification.session": "pi session",
  },
  "zh-CN": {
    "menu.about": "关于 pi-gui-zh",
    "menu.services": "服务",
    "menu.hide": "隐藏 pi-gui-zh",
    "menu.hideOthers": "隐藏其他应用",
    "menu.showAll": "全部显示",
    "menu.quit": "退出 pi-gui-zh",
    "menu.file": "文件",
    "menu.newWindow": "新建窗口",
    "menu.openFolder": "打开文件夹…",
    "menu.close": "关闭窗口",
    "menu.edit": "编辑",
    "menu.view": "显示",
    "menu.window": "窗口",
    "dialog.openWorkspace": "打开工作区文件夹",
    "dialog.attachFiles": "添加附件",
    "dialog.cancel": "取消",
    "dialog.ok": "确定",
    "notification.agentFinished": "智能体已完成回复",
    "notification.needsInput": "需要你的输入",
    "notification.session": "Pi 对话",
  },
} as const;

export type MainTranslationKey = keyof (typeof messages)["en"];

let currentLanguage: AppLanguage = normalizeMainLanguage(process.env.PI_APP_LANGUAGE);

export function normalizeMainLanguage(value: unknown): AppLanguage {
  return value === "en" ? "en" : "zh-CN";
}

export function getMainLanguage(): AppLanguage {
  return currentLanguage;
}

export function setMainLanguage(language: AppLanguage): AppLanguage {
  currentLanguage = normalizeMainLanguage(language);
  return currentLanguage;
}

export function mainT(key: MainTranslationKey): string {
  return messages[currentLanguage][key] ?? messages.en[key];
}
