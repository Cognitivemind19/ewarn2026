import { Page, Locator, expect } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  // ==========================================
  // 🧭 NAVIGATION
  // ==========================================

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // ==========================================
  // 🖱️ MOUSE ACTIONS
  // ==========================================

  async clickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async doubleClickElement(selector: string): Promise<void> {
    await this.page.locator(selector).dblclick();
  }

  async rightClickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click({ button: "right" });
  }

  async hoverElement(selector: string): Promise<void> {
    await this.page.locator(selector).hover();
  }

  async dragAndDropElement(source: string, target: string): Promise<void> {
    await this.page.locator(source).dragTo(this.page.locator(target));
  }

  // ==========================================
  // ⌨️ KEYBOARD & INPUT ACTIONS
  // ==========================================

  async fillField(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  async typeText(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).pressSequentially(value);
  }

  async clearField(selector: string): Promise<void> {
    await this.page.locator(selector).clear();
  }

  async pressKey(selector: string, key: string): Promise<void> {
    await this.page.locator(selector).press(key);
  }

  async pressKeyboard(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  // ==========================================
  // 📋 FORM ACTIONS
  // ==========================================

  async selectDropdown(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  async selectDropdownByLabel(selector: string, label: string): Promise<void> {
    await this.page.locator(selector).selectOption({ label });
  }

  async selectDropdownByIndex(selector: string, index: number): Promise<void> {
    await this.page.locator(selector).selectOption({ index });
  }

  async checkCheckbox(selector: string): Promise<void> {
    await this.page.locator(selector).check();
  }

  async uncheckCheckbox(selector: string): Promise<void> {
    await this.page.locator(selector).uncheck();
  }

  async isChecked(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isChecked();
  }

  async uploadFile(selector: string, filePath: string): Promise<void> {
    await this.page.locator(selector).setInputFiles(filePath);
  }

  // ==========================================
  // 📝 TEXT & CONTENT ACTIONS
  // ==========================================

  async getText(selector: string): Promise<string> {
    return await this.page.locator(selector).innerText();
  }

  async getTextContent(selector: string): Promise<string | null> {
    return await this.page.locator(selector).textContent();
  }

  async getInnerHTML(selector: string): Promise<string> {
    return await this.page.locator(selector).innerHTML();
  }

  async getInputValue(selector: string): Promise<string> {
    return await this.page.locator(selector).inputValue();
  }

  async getAttribute(selector: string, attribute: string): Promise<string | null> {
    return await this.page.locator(selector).getAttribute(attribute);
  }

  // ==========================================
  // 👁️ VISIBILITY & STATE ACTIONS
  // ==========================================

  async isVisible(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isVisible();
  }

  async isHidden(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isHidden();
  }

  async isEnabled(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isEnabled();
  }

  async isDisabled(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isDisabled();
  }

  async isEditable(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isEditable();
  }

  // ==========================================
  // ⏳ WAIT ACTIONS
  // ==========================================

  async waitForElement(selector: string, timeout = 10000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: "visible", timeout });
  }

  async waitForElementHidden(selector: string, timeout = 10000): Promise<void> {
    await this.page.locator(selector).waitFor({ state: "hidden", timeout });
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState("domcontentloaded");
  }

  async waitForNetworkIdle(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  async waitForUrl(url: string, timeout = 10000): Promise<void> {
    await this.page.waitForURL(url, { timeout });
  }

  async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  // ==========================================
  // 📜 SCROLL ACTIONS
  // ==========================================

  async scrollIntoView(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  // ==========================================
  // 🪟 ALERT ACTIONS
  // ==========================================

  async acceptAlert(): Promise<void> {
    this.page.on("dialog", (dialog) => dialog.accept());
  }

  async dismissAlert(): Promise<void> {
    this.page.on("dialog", (dialog) => dialog.dismiss());
  }

  async getAlertText(): Promise<string> {
    return new Promise((resolve) => {
      this.page.on("dialog", (dialog) => {
        resolve(dialog.message());
        dialog.accept();
      });
    });
  }

  // ==========================================
  // 📸 SCREENSHOT ACTIONS
  // ==========================================

  async takeScreenshot(path: string): Promise<void> {
    await this.page.screenshot({ path });
  }

  async takeElementScreenshot(selector: string, path: string): Promise<void> {
    await this.page.locator(selector).screenshot({ path });
  }

  // ==========================================
  // ✅ ASSERT ACTIONS
  // ==========================================

  async assertText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  async assertExactText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveText(expectedText);
  }

  async assertVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  async assertHidden(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  async assertEnabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeEnabled();
  }

  async assertDisabled(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeDisabled();
  }

  async assertChecked(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeChecked();
  }

  async assertUrl(expectedUrl: string): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  async assertTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async assertAttributeValue(
    selector: string,
    attribute: string,
    value: string
  ): Promise<void> {
    await expect(this.page.locator(selector)).toHaveAttribute(attribute, value);
  }

  async assertInputValue(selector: string, value: string): Promise<void> {
    await expect(this.page.locator(selector)).toHaveValue(value);
  }

  async assertCount(selector: string, count: number): Promise<void> {
    await expect(this.page.locator(selector)).toHaveCount(count);
  }

  // ==========================================
  // 🔧 UTILITY ACTIONS
  // ==========================================

  async getLocator(selector: string): Promise<Locator> {
    return this.page.locator(selector);
  }

  async getCount(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  async focusElement(selector: string): Promise<void> {
    await this.page.locator(selector).focus();
  }

  async blurElement(selector: string): Promise<void> {
    await this.page.locator(selector).blur();
  }

  async tapElement(selector: string): Promise<void> {
    await this.page.locator(selector).tap();
  }
}