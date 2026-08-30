import { expect, test, type Page } from "@playwright/test";
import {
  getApplicationMenuItemInfo,
  launchDesktop,
  makeUserDataDir,
  triggerApplicationMenuItem,
} from "../helpers/electron-app";

async function openSettings(page: Page, label: "设置" | "Settings"): Promise<void> {
  const appearanceLabel = label === "设置" ? "外观" : "Appearance";
  const languageRadio = page.getByRole("radio", { name: label === "设置" ? "简体中文" : "Simplified Chinese" });
  if (await languageRadio.count()) {
    return;
  }
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.getByRole("button", { name: appearanceLabel, exact: true }).click();
  await expect(languageRadio).toBeVisible();
}

test("defaults to Chinese, synchronizes language across windows, and persists it", async () => {
  test.setTimeout(60_000);
  const userDataDir = await makeUserDataDir();
  const firstRun = await launchDesktop(userDataDir, {
    testMode: "background",
    envOverrides: { PI_APP_LANGUAGE: "zh-CN" },
  });

  try {
    const firstWindow = await firstRun.firstWindow();
    await expect(firstWindow.locator("html")).toHaveAttribute("lang", "zh-CN");
    await openSettings(firstWindow, "设置");

    await firstWindow.getByRole("radio", { name: "English" }).check();
    await expect(firstWindow.locator("html")).toHaveAttribute("lang", "en");
    await expect(firstWindow.getByRole("button", { name: "General", exact: true })).toBeVisible();
    await expect.poll(async () => (await getApplicationMenuItemInfo(firstRun, "file.new-window"))?.label).toBe("New Window");

    const existingWindows = new Set(firstRun.electronApp.windows());
    expect(await triggerApplicationMenuItem(firstRun, "file.new-window")).toBe(true);
    await expect.poll(() => firstRun.electronApp.windows().length).toBe(existingWindows.size + 1);
    const secondWindow = firstRun.electronApp.windows().find((candidate) => !existingWindows.has(candidate));
    expect(secondWindow).toBeDefined();
    await secondWindow!.waitForLoadState("domcontentloaded");
    await expect(secondWindow!.locator("html")).toHaveAttribute("lang", "en");

    await firstWindow.getByRole("radio", { name: "Simplified Chinese" }).check();
    await expect(firstWindow.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(secondWindow!.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(firstWindow.getByRole("button", { name: "通用", exact: true })).toBeVisible();
    await expect.poll(async () => (await getApplicationMenuItemInfo(firstRun, "file.new-window"))?.label).toBe("新建窗口");
  } finally {
    await firstRun.close();
  }

  const secondRun = await launchDesktop(userDataDir, { testMode: "background" });
  try {
    const window = await secondRun.firstWindow();
    await expect(window.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(window.getByRole("button", { name: "通用", exact: true })).toBeVisible();
  } finally {
    await secondRun.close();
  }
});
