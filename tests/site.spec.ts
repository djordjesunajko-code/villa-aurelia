import { mkdir } from 'node:fs/promises'
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const widths = [390, 430, 768, 1440, 1920]
const routes = ['/rooms', '/rooms/garden-suite', '/rooms/lakeview-suite', '/rooms/aurelia-suite', '/rooms/private-villa', '/experiences', '/dining', '/spa', '/gallery', '/about', '/contact', '/booking', '/privacy']

for (const width of widths) {
  test(`homepage and booking fit at ${width}px`, async ({ page }, testInfo) => {
    const height = width === 390 ? 844 : width === 430 ? 932 : width === 768 ? 1024 : width === 1920 ? 1080 : 900
    await page.setViewportSize({ width, height })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('A slower way to experience luxury.')
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, image => {
        image.loading = 'eager'
        return image.decode()
      }))
    })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    if (process.env.PLAYWRIGHT_CAPTURE === '1' && testInfo.project.name === 'chromium') {
      await mkdir('.review', { recursive: true })
      await page.screenshot({ path: `.review/home-${width}.png` })
      if (width === 390 || width === 1440) await page.screenshot({ path: `.review/home-${width}-full.png`, fullPage: true })
    }
    await page.getByRole('main').getByRole('link', { name: 'Book your stay' }).first().click()
    await expect(page.getByRole('heading', { name: 'Plan your stay.' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
  })
}

test('static entries and page metadata work on direct navigation', async ({ page }) => {
  for (const route of routes) {
    const result = await page.goto(route + '/')
    expect(result?.status(), route).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page).toHaveTitle(/Villa Aurelia$/)
    const html = await result?.text()
    expect(html, route).toMatch(/<meta property="og:title" content="[^"]+\| Villa Aurelia">/)
  }
})

test('mobile menu, estate locations and FAQ work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const menu = page.getByRole('dialog', { name: 'Explore Villa Aurelia' })
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: 'Wellness' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Aurelia Wellness Spa.')
  await expect(menu).toBeHidden()
  await page.getByRole('banner').getByRole('link', { name: 'Villa Aurelia home' }).click()
  await page.getByRole('link', { name: 'Discover Villa Aurelia', exact: true }).click()
  await expect(page).toHaveURL(/#discover$/)
  await expect(page.getByRole('banner')).toHaveClass(/header-solid/)
  for (const location of ['Infinity pool', 'Restaurant', 'Spa', 'Gardens', 'Private dock', 'Main villa']) {
    await page.getByRole('button', { name: location, exact: true }).first().click()
    await expect(page.locator('#estate-location').getByRole('heading', { name: location })).toBeVisible()
  }
  await page.getByText('Is breakfast included?', { exact: true }).click()
  await expect(page.getByText('Yes. All four rates include breakfast.', { exact: false })).toBeVisible()
})

test('galleries support filters, deep links, fullscreen, keyboard and focus return', async ({ page }) => {
  await page.goto('/gallery?photo=dawn')
  const dialog = page.getByRole('dialog', { name: 'Full-screen photo gallery' })
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('figcaption')).toContainText('sun rising')
  await page.keyboard.press('ArrowRight')
  await expect(dialog.locator('figcaption')).toContainText('four-poster')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await page.getByRole('button', { name: 'Interiors', exact: true }).click()
  await expect(page.getByRole('button', { name: /^Open photo:/ })).toHaveCount(4)
  const openPhoto = page.getByRole('button', { name: /^Open photo:/ }).first()
  await openPhoto.click()
  await dialog.getByRole('button', { name: 'Next photo' }).click()
  await expect(dialog.locator('figcaption')).toContainText('ochre walls')
  await dialog.getByRole('button', { name: 'Close photo gallery' }).click()
  await expect(openPhoto).toBeFocused()
  await page.goto('/rooms/garden-suite')
  await page.getByRole('button', { name: 'An Italian marble bathroom with antique brass fixtures' }).click()
  await page.getByRole('button', { name: 'View room photo full screen' }).click()
  await expect(dialog.locator('figcaption')).toContainText('marble bathroom')
})

test('booking validates dates and room capacity, totals extras, reviews and cancels', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const date = (offset: number) => {
    const result = new Date()
    result.setDate(result.getDate() + offset)
    return `${result.getFullYear()}-${String(result.getMonth() + 1).padStart(2, '0')}-${String(result.getDate()).padStart(2, '0')}`
  }
  await page.goto('/rooms/garden-suite')
  await page.getByRole('link', { name: 'Book this room' }).click()
  const checkIn = page.getByLabel('Check-in', { exact: true })
  const checkOut = page.getByLabel('Check-out', { exact: true })
  await expect(page.getByLabel('Accommodation')).toHaveValue('garden-suite')
  await page.getByRole('button', { name: 'Review reservation' }).click()
  await expect(checkIn).toBeFocused()
  await expect(page.getByText('Choose a check-in date.')).toBeVisible()
  await checkIn.fill(date(-1))
  await expect(page.getByText('Check-in must be today or later.')).toBeVisible()
  await checkIn.fill(date(10))
  await checkOut.fill(date(10))
  await expect(page.getByText('Check-out must be after check-in.')).toBeVisible()
  await checkOut.fill(date(13))
  await page.getByLabel('Children').selectOption('1')
  await expect(page.getByText(/The Garden Suite sleeps up to 2/)).toBeVisible()
  await page.getByLabel('Accommodation').selectOption('lakeview-suite')
  await page.getByRole('checkbox', { name: /Private Boat Excursion/ }).check()
  await page.getByRole('checkbox', { name: /Infinity Pool/ }).check()
  await expect(page.getByText('€420 × 3 nights')).toBeVisible()
  await expect(page.locator('.booking-summary').getByText('€1,540')).toBeVisible()
  await page.getByRole('button', { name: 'Review reservation' }).click()
  const reviewHeading = page.getByRole('heading', { name: 'Review your reservation' })
  await expect(reviewHeading).toBeFocused()
  await expect.poll(async () => (await reviewHeading.boundingBox())?.y ?? 0).toBeGreaterThan(69)
  await expect(page.getByText('2 adults, 1 child')).toBeVisible()
  if (process.env.PLAYWRIGHT_CAPTURE === '1' && testInfo.project.name === 'chromium') {
    await mkdir('.review', { recursive: true })
    await page.evaluate(async () => {
      await document.fonts.ready
      window.scrollTo(0, 0)
    })
    await page.screenshot({ path: '.review/reservation-review-390.png', fullPage: true })
  }
  await page.getByRole('button', { name: 'Edit your stay' }).click()
  await expect(page.getByLabel('Accommodation')).toHaveValue('lakeview-suite')
  await page.getByRole('button', { name: 'Review reservation' }).click()
  await page.getByRole('button', { name: 'Confirm demo reservation' }).click()
  await expect(page.getByRole('heading', { name: 'Demonstration confirmed.' })).toBeFocused()
  await expect(page.getByText(/^VA-[A-Z0-9]{7}$/)).toBeVisible()
  await page.getByRole('button', { name: 'Cancel demo reservation' }).click()
  await expect(page.getByText(/demonstration reservation was cancelled/)).toBeVisible()
  await expect(page.getByLabel('Accommodation')).toHaveValue('')
  await expect(checkIn).toHaveValue('')
})

test('dining add-on and automated accessibility checks', async ({ page }) => {
  await page.goto('/')
  const home = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(home.violations).toEqual([])
  await page.goto('/dining')
  await expect(page.getByRole('heading', { name: 'Dinner menu' })).toBeVisible()
  await page.getByRole('link', { name: 'Add dinner to a stay' }).click()
  await expect(page.getByRole('checkbox', { name: /Dinner at La Terrazza/ })).toBeChecked()
  const booking = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(booking.violations).toEqual([])
})

test('hero entrance completes with standard motion enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 }).locator('em')).toHaveCSS('opacity', '1')
  await expect(page.getByRole('main').getByRole('link', { name: 'Book your stay' }).first()).toBeVisible()
})
