import { swipeUp } from '../../utils/mobile-gesture.js';

export class ProductScreen {
  constructor(driver) {
    this.driver = driver;
  }

  async isProductVisible(productName) {
    const elements = await this.driver.$$(
      `android=new UiSelector().text("${productName}")`
    );

    return elements.length > 0;
  }

  async findProduct(productName) {
  let maxSwipe = 10;

  while (maxSwipe > 0) {
    const visible =
      await this.isProductVisible(productName);

    if (visible) {
      return true;
    }

    await swipeUp(this.driver);

    maxSwipe--;
  }

  return false;
}
}