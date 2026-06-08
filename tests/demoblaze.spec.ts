import { test, expect } from '@playwright/test';

test('Add product to cart and verify', async ({ page }) => {
  // Step 1: Navigate to demoblaze.com
  await page.goto('https://www.demoblaze.com');
  
  // Wait for the page to load and products to be visible
  await page.waitForSelector('.card-block', { timeout: 10000 });
  
  // Step 2: Select a product from the list
  // Click on the first product card
  const firstProduct = page.locator('.card-block').first();
  await expect(firstProduct).toBeVisible();
  
  // Get the product link and click it
  const productLink = firstProduct.locator('a').first();
  const productName = await productLink.textContent();
  await productLink.click();
  
  // Wait for product details page to load
  await page.waitForSelector('h1', { timeout: 10000 });
  
  // Step 3: Add the product to the cart
  const addToCartButton = page.locator('button:has-text("Add to cart")');
  await expect(addToCartButton).toBeVisible();
  
  // Set up listener for the alert dialog before clicking
  page.once('dialog', dialog => {
    expect(dialog.message()).toContain('added');
    dialog.accept();
  });
  
  await addToCartButton.click();
  
  // Wait a moment for dialog to be handled
  await page.waitForTimeout(500);
  
  // Step 4: Navigate to cart and verify the product appears
  const cartLink = page.locator('a:has-text("Cart")');
  await cartLink.click();
  
  // Wait for cart table to load
  await page.waitForSelector('table tbody', { timeout: 10000 });
  
  // Verify the product appears in the cart
  // Check that the cart is not empty
  const cartItems = page.locator('table tbody tr');
  await expect(cartItems).not.toHaveCount(0);
  
  // Verify the product name appears in the cart table
  const cartProductCell = page.locator(`tbody tr td:has-text("${productName}")`);
  await expect(cartProductCell).toBeVisible();
});
