import type { RuntimeSnapshot } from "@pi-gui/session-driver/runtime-types";
import { buildModelOptions } from "./composer-commands";
import i18n from "./i18n";

export type ModelOnboardingSettingsSection = "models" | "providers";

export interface ModelOnboardingNotice {
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly actionSection: ModelOnboardingSettingsSection;
}

export interface ModelOnboardingState {
  readonly hasSelectableModels: boolean;
  readonly requiresModelSelection: boolean;
  readonly unselectedModelLabel: string;
  readonly emptyModelTitle: string;
  readonly emptyModelDescription: string;
  readonly notice?: ModelOnboardingNotice;
}

interface ModelSelectionInput {
  readonly provider: string | undefined;
  readonly modelId: string | undefined;
}

export function deriveModelOnboardingState(
  runtime: RuntimeSnapshot | undefined,
  currentSelection: ModelSelectionInput,
): ModelOnboardingState {
  const selectableModels = buildModelOptions(runtime);
  const selectableSet = new Set(selectableModels.map((model) => `${model.providerId}:${model.modelId}`));
  const hasSelectableModels = selectableModels.length > 0;
  const connectedProviderCount = runtime?.providers.filter((provider) => provider.hasAuth).length ?? 0;
  const settingsDefault = {
    provider: runtime?.settings.defaultProvider,
    modelId: runtime?.settings.defaultModelId,
  };
  const hasDefaultModel = Boolean(settingsDefault.provider && settingsDefault.modelId);
  const defaultModelUsable = isUsableSelection(settingsDefault, selectableSet);
  const hasCurrentSelection = Boolean(currentSelection.provider && currentSelection.modelId);
  const currentSelectionUsable = isUsableSelection(currentSelection, selectableSet);

  if (!hasSelectableModels) {
    return {
      hasSelectableModels: false,
      requiresModelSelection: true,
      unselectedModelLabel: i18n.t("model.noModels"),
      emptyModelTitle: i18n.t("model.noModels"),
      emptyModelDescription:
        connectedProviderCount > 0
          ? i18n.t("model.enableModels")
          : i18n.t("model.connectProvider"),
      notice: connectedProviderCount > 0
        ? {
            title: i18n.t("model.noModels"),
            description: i18n.t("model.allDisabled"),
            actionLabel: i18n.t("model.openModels"),
            actionSection: "models",
          }
        : {
            title: i18n.t("model.noModels"),
            description: i18n.t("model.connectBeforeChoosing"),
            actionLabel: i18n.t("model.openProviders"),
            actionSection: "providers",
          },
    };
  }

  if (hasCurrentSelection && !currentSelectionUsable) {
    return {
      hasSelectableModels: true,
      requiresModelSelection: true,
      unselectedModelLabel: i18n.t("model.pick"),
      emptyModelTitle: i18n.t("model.noModels"),
      emptyModelDescription: i18n.t("model.pickDescription"),
      notice: {
        title: i18n.t("model.selectedUnavailable"),
        description: hasDefaultModel
          ? i18n.t("model.selectedUnavailableDefault")
          : i18n.t("model.selectedUnavailableNoDefault"),
        actionLabel: i18n.t("model.openModels"),
        actionSection: "models",
      },
    };
  }

  if (!hasDefaultModel) {
    return {
      hasSelectableModels: true,
      requiresModelSelection: !currentSelectionUsable,
      unselectedModelLabel: i18n.t("model.pick"),
      emptyModelTitle: i18n.t("model.noDefault"),
      emptyModelDescription: i18n.t("model.pickDescription"),
      notice: currentSelectionUsable
        ? undefined
        : {
            title: i18n.t("model.noDefault"),
            description: i18n.t("model.setDefault"),
            actionLabel: i18n.t("model.openModels"),
            actionSection: "models",
          },
    };
  }

  if (!defaultModelUsable) {
    const defaultLabel = `${settingsDefault.provider}:${settingsDefault.modelId}`;
    return {
      hasSelectableModels: true,
      requiresModelSelection: !currentSelectionUsable,
      unselectedModelLabel: i18n.t("model.pick"),
      emptyModelTitle: i18n.t("model.defaultUnavailable"),
      emptyModelDescription: i18n.t("model.pickDescription"),
      notice: {
        title: i18n.t("model.defaultUnavailable"),
        description: currentSelectionUsable
          ? i18n.t("model.savedDefaultUnavailable", { defaultLabel })
          : i18n.t("model.savedDefaultUnavailableChoose", { defaultLabel }),
        actionLabel: i18n.t("model.openModels"),
        actionSection: "models",
      },
    };
  }

  return {
    hasSelectableModels: true,
    requiresModelSelection: false,
    unselectedModelLabel: i18n.t("model.pick"),
    emptyModelTitle: i18n.t("model.noModels"),
    emptyModelDescription: i18n.t("model.pickDescription"),
  };
}

function isUsableSelection(
  selection: ModelSelectionInput,
  selectableSet: ReadonlySet<string>,
): boolean {
  return Boolean(selection.provider && selection.modelId && selectableSet.has(`${selection.provider}:${selection.modelId}`));
}
