import type { RuntimeExtensionRecord } from "@pi-gui/session-driver/runtime-types";
import i18n from "./i18n";

export function extensionSourceSummary(extension: RuntimeExtensionRecord): string {
  return `${extensionScopeLabel(extension)} · ${extension.sourceInfo.origin}`;
}

export function extensionScopeLabel(extension: RuntimeExtensionRecord): string {
  if (extension.sourceInfo.source === "builtin" && extension.sourceInfo.origin === "top-level") {
    return i18n.t("extensions.builtIn");
  }
  if (extension.sourceInfo.scope === "project") return i18n.t("extensions.scopeProject");
  if (extension.sourceInfo.scope === "user") return i18n.t("extensions.scopeUser");
  return extension.sourceInfo.scope;
}
