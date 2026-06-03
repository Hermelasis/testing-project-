const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async expectUrlContains(value) {
    await expect(this.page).toHaveURL(new RegExp(value));
  }

  async expectNoBlankPage() {
    await expect(this.page.locator('body')).toBeVisible();
    const metrics = await this.page.evaluate(() => {
      const body = document.body;
      const textLength = (body?.innerText || '').trim().length;
      const bodyHeight = body ? body.scrollHeight : 0;
      const bodyWidth = body ? body.scrollWidth : 0;
      return { textLength, bodyHeight, bodyWidth };
    });

    expect(metrics.bodyHeight, 'Body height indicates a blank page').toBeGreaterThan(100);
    expect(metrics.bodyWidth, 'Body width indicates a blank page').toBeGreaterThan(100);
    expect(metrics.textLength, 'Body text is unexpectedly empty').toBeGreaterThan(5);
  }

  async getBrokenImages() {
    return this.page.evaluate(() => {
      const images = Array.from(document.images || []);
      return images
        .filter((img) => img.src && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.src);
    });
  }

  async expectNoBrokenImages(maxAllowed = 0) {
    const broken = await this.getBrokenImages();
    expect(
      broken.length,
      `Broken image URLs: ${broken.join(', ')}`
    ).toBeLessThanOrEqual(maxAllowed);
  }
}

module.exports = { BasePage };
