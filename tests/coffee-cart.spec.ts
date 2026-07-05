import { test, expect } from '@playwright/test';

// App under test: Coffee Cart — https://seleniumbase.io/coffee/
// Routes: menu — /coffee/, cart — /coffee/cart
//
// This file is a structural skeleton only. Test bodies are intentionally
// left as test.skip(true, 'TODO: ...') placeholders — no locators or
// expect() assertions are implemented yet. Replace each TODO with the
// real steps/assertions described in the comment.

test.describe('Coffee Cart', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/coffee/');
  });

//TODO: verify the cup list is visible and the Total/checkout button is visible'
  test('Smoke: menu loads with drinks list and Total button @smoke', async ({ page }) => {
    const drinks = page.locator('[data-test]:not([data-test="checkout"])');
    await expect(drinks.first()).toBeVisible();
    await expect(drinks).toHaveCount(9);

    const totalButton = page.locator('[data-test="checkout"]');
    await expect(totalButton).toBeVisible();
    await expect(totalButton).toHaveText('Total: $0.00');
  });

  //TODO: click two different cups (e.g. by aria-label/data-test), then assert '
  test('Adding two different drinks updates the header cart counter and Total', async ({
    page,
  }) => {
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[data-test="Mocha"]').click();

    const cartLink = page.getByRole('link', { name: 'Cart page' });
    await expect(cartLink).toHaveText('cart (2)');

    const totalButton = page.locator('[data-test="checkout"]');
    await expect(totalButton).toHaveText('Total: $18.00');
  });

  //TODO: add 2 drinks, navigate to /coffee/cart, assert item rows ' + 'locator.toHaveCount(2)',
  test('Cart page lists exactly the added items', async ({ page }) => {
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[data-test="Mocha"]').click();

    await page.getByRole('link', { name: 'Cart page' }).click();

    const itemRows = page.locator('ul:not(.cart-preview) li.list-item');
    await expect(itemRows).toHaveCount(2);
  });

//'TODO: on /coffee/cart, click the "+" control for one item, then assert ' +
// 'header cart counter and Total reflect the new quantity/sum',
  test('Increasing item quantity on the cart page updates counter and Total', async ({
    page,
  }) => {
    await page.locator('[data-test="Espresso"]').click();
    await page.locator('[data-test="Mocha"]').click();
    await page.getByRole('link', { name: 'Cart page' }).click();

    await page
      .locator('ul:not(.cart-preview)')
      .getByRole('button', { name: 'Add one Espresso' })
      .click();

    const cartLink = page.getByRole('link', { name: 'Cart page' });
    await expect(cartLink).toHaveText('cart (3)');

    const totalButton = page.locator('[data-test="checkout"]');
    await expect(totalButton).toHaveText('Total: $28.00');
  });

//  'TODO: navigate straight to /coffee/cart without adding anything, assert ' +
//       'item list locator.toHaveCount(0) (or the list container is hidden)',
  test('Empty cart shows no items on a fresh session', async ({ page }) => {
    await page.goto('/coffee/cart');

    const itemRows = page.locator('ul:not(.cart-preview) li.list-item');
    await expect(itemRows).toHaveCount(0);
  });

 // 'TODO: click the Total/Pay button, assert the payment modal is visible, ' +
 // 'then use expect.soft for the Name field, Email field and Submit button',
  test('Payment modal shows Name, Email and Submit', async ({ page }) => {
    await page.locator('[data-test="checkout"]').click();

    const paymentModal = page.locator('.modal');
    await expect(paymentModal).toBeVisible();

    await expect.soft(page.locator('#name')).toBeVisible();
    await expect.soft(page.locator('#email')).toBeVisible();
    await expect.soft(page.locator('#submit-payment')).toBeVisible();
  });

//'TODO (bonus): add 3 drinks so the promo dialog appears, click "No", ' +
//'then assert the scenario completes (e.g. cart still has 3 items)',
  test.describe('Optional', () => {
    test('Promo dialog after a 3rd drink is dismissed with No', async ({ page }) => {
      await page.locator('[data-test="Espresso"]').click();
      await page.locator('[data-test="Mocha"]').click();
      await page.locator('[data-test="Americano"]').click();

      const promo = page.locator('.promo');
      await expect(promo).toBeVisible();

      await page.getByRole('button', { name: "Nah, I'll skip." }).click();
      await expect(promo).toBeHidden();

      const cartLink = page.getByRole('link', { name: 'Cart page' });
      await expect(cartLink).toHaveText('cart (3)');
    });



    // 'TODO (bonus): open the payment modal, fill Name and Email, click Submit, ' +
    // 'assert a success message/state appears',
    test('Completed payment form shows a success message', async ({ page }) => {
      await page.locator('[data-test="checkout"]').click();
      await page.locator('#name').fill('Test User');
      await page.locator('#email').fill('test@example.com');
      await page.locator('#submit-payment').click();

      const successMessage = page.locator('.snackbar');
      await expect(successMessage).toBeVisible();
      await expect(successMessage).toHaveText(
        'Thanks for your purchase. Please check your email for payment.',
      );
    });

    // TODO (bonus): implement the real assertions for this scenario
    test('Skipped on a specific browser with a documented reason', async ({
      page,
      browserName,
    }) => {
      test.skip(
        browserName === 'webkit',
        'webkit project is disabled in playwright.config.ts for this assignment',
      );

      const drinks = page.locator('[data-test]:not([data-test="checkout"])');
      await expect(drinks).toHaveCount(9);
    });

    //'TODO (bonus): implement the real assertions for this scenario')
    test('Annotated with a tracking issue', async ({ page }) => {
      const issueUrl = 'https://example.com/issues/123';
      test.info().annotations.push({ type: 'issue', description: issueUrl });

      const totalButton = page.locator('[data-test="checkout"]');
      await expect(totalButton).toBeVisible();
      await expect(totalButton).toHaveText('Total: $0.00');
    });
  });
});
