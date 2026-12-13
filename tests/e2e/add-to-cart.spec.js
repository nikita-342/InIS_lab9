import { expect, test } from '@playwright/test'

test('добавление товара в корзину', async ({ page }) => {
  await page.route('**/api/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        {
          _id: '64b0f2455b05deeca3f241f52',
          name: 'Тестовый набор',
          price: 15,
          imageUrl: '/assets/product-icons.svg'
        }
      ])
    })
  })

  await page.goto('/products')
  await page.getByRole('button', { name: 'Add to Cart' }).click()
  await page.getByRole('button', { name: 'Корзина' }).click()

  const panel = page.locator('aside')
  await expect(panel.getByText('Тестовый набор')).toBeVisible()
  await expect(panel.getByText('$15 × 1')).toBeVisible()
})
