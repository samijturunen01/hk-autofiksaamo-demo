/**
 * HK Autofiksaamo – customer-specific checks: conversion paths, verified facts, the hero (work strip
 * fully visible, frames inside the section), the signature moment, the service selector (equal
 * height, hover preview), reveals without vertical motion, the gallery viewer, the contact page
 * order and the demo form.
 */
import { expect, test, type Page } from '@playwright/test'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { ready, trackErrors, url } from '../starter/helpers'

const TEL = 'tel:+358505661436'

test('home: H1, call and price CTAs are in the first screen; facts are the verified ones', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('h1')).toContainText('Pesut, kiillotukset ja vahaukset Joensuussa')
  await expect(page.locator('h1')).toBeInViewport()
  const hero = page.locator('#main section[aria-labelledby="hero-title"]')
  await expect(hero.locator(`a[href="${TEL}"]`)).toBeInViewport()
  await expect(hero.locator('a[href*="/yhteystiedot"]')).toBeInViewport()
  await expect(page.locator('footer a[href="mailto:hk.autofiksaamo@saunalahti.fi"]')).toHaveCount(1)
  await expect(page.locator('footer')).toContainText('1567844-7')
  await expect(page.locator('footer')).toContainText('Salpakatu 12 B')
  expect(errors).toEqual([])
})

async function heroBoxes(page: Page) {
  return page.evaluate(() => {
    const section = document.querySelector('section[aria-labelledby="hero-title"]')!.getBoundingClientRect()
    const frames = [...document.querySelectorAll<HTMLElement>('.hero-strip .frame')]
      .filter((f) => getComputedStyle(f.closest('li')!).display !== 'none')
      .map((f) => {
        const r = f.getBoundingClientRect()
        // The extrusion shadow (final state) reaches right/down of the frame by its offsets.
        const [sx = 0, sy = 0] = (getComputedStyle(f).boxShadow.match(/(-?[\d.]+)px/g) ?? []).map(parseFloat)
        return { top: r.top, left: r.left, right: r.right + sx, bottom: r.bottom + sy }
      })
    const header = document.querySelector('header')!.getBoundingClientRect()
    const bars = [...document.querySelectorAll<HTMLElement>('div.fixed')].filter((d) => getComputedStyle(d).display !== 'none')
    const barTop = bars.length ? Math.min(...bars.map((b) => b.getBoundingClientRect().top)) : window.innerHeight
    return { section, frames, header, barTop }
  })
}

for (const [w, h] of [
  [1920, 1080],
  [1536, 864],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [390, 844],
  [360, 740],
] as const) {
  test(`hero ${w}×${h}: work frames and their shadows stay inside the hero`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url('/'))
    await ready(page)
    const b = await heroBoxes(page)
    expect(b.frames.length).toBeGreaterThanOrEqual(2)
    for (const f of b.frames) {
      expect(f.top).toBeGreaterThanOrEqual(b.section.top + 12)
      expect(f.left).toBeGreaterThanOrEqual(b.section.left + 12)
      expect(f.right).toBeLessThanOrEqual(b.section.right - 12)
      expect(f.bottom).toBeLessThanOrEqual(b.section.bottom - 12)
    }
  })
}

for (const [w, h] of [
  [1366, 768],
  [1280, 720],
  [390, 844],
  [360, 740],
] as const) {
  test(`hero ${w}×${h}: the work photos are fully visible without scrolling`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url('/'))
    await ready(page)
    const b = await heroBoxes(page)
    for (const f of b.frames) {
      expect(f.top).toBeGreaterThanOrEqual(b.header.bottom - 1)
      expect(f.bottom).toBeLessThanOrEqual(b.barTop + 1)
    }
  })
}

test('signature moment never hides the H1/CTA, ends itself and does not replay internally', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator(`#main a[href="${TEL}"]`).first()).toBeVisible()
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
  await page.getByRole('link', { name: 'Kaikki palvelut' }).click()
  await expect(page).toHaveURL(/\/palvelut$/)
  await page.locator('[data-home-link]').first().click()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/)
})

test('service selector: every option keeps the same height (click and keyboard)', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  const below = page.locator('#ajoneuvot-otsikko')
  await tabs.first().scrollIntoViewIfNeeded()
  const y0 = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const n = await tabs.count()
  expect(n).toBe(3)
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
  }
  await tabs.nth(n - 1).focus()
  await page.keyboard.press('Home')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
})

test('service selector: mouse hover previews without selecting and returns on leave', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse hover only')
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  await tabs.first().scrollIntoViewIfNeeded()
  await tabs.nth(2).hover()
  await expect(page.locator('[data-service-panel="pinnoitus"]')).toBeVisible()
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-service-panel="pinnoitus"] h3').hover()
  await expect(page.locator('[data-service-panel="pinnoitus"]')).toBeVisible()
  await page.mouse.move(5, 5)
  await expect(page.locator('[data-service-panel="pesut"]')).toBeVisible()
  await expect(page.locator('[data-service-panel="pinnoitus"]')).toBeHidden()
})

test('scroll reveals have no vertical offset and text is visible before they play', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const offsets = await page.evaluate(() =>
    [...document.querySelectorAll('[data-reveal]')].map((el) => {
      const targets = [el, ...el.querySelectorAll('img')]
      return targets.map((t) => new DOMMatrixReadOnly(getComputedStyle(t).transform === 'none' ? undefined : getComputedStyle(t).transform).m42)
    }),
  )
  for (const list of offsets) for (const y of list) expect(y).toBe(0)
  await expect(page.locator('#arviot-otsikko')).toHaveCSS('opacity', '1')
})

test('reviews show the true Google rating, the source and links to all reviews', async ({ page }) => {
  await page.goto(url('/'))
  const section = page.locator('section[aria-labelledby="arviot-otsikko"]')
  await expect(section.getByText('3 arvostelua')).toBeVisible()
  await expect(section.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista')).toBeVisible()
  await expect(section.locator('a[href*="placeid=ChIJb1EI6PaGm0YR_0u1yxIdoU8"]')).toBeVisible()
})

test('gallery: filter and fullscreen viewer work with the keyboard', async ({ page }) => {
  await page.goto(url('/tyonaytteet'))
  await ready(page)
  await page.getByRole('button', { name: /^Veneet/ }).click()
  await expect(page.locator('[data-gallery] li')).toHaveCount(3)
  await page.locator('[data-gallery] button').first().click()
  const dialog = page.locator('dialog[open]')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('figcaption')).toContainText('1 / 3')
  await page.keyboard.press('ArrowRight')
  await expect(dialog.locator('figcaption')).toContainText('2 / 3')
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog[open]')).toHaveCount(0)
})

test('contact page: the inquiry form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const order = await page.evaluate(() => [...document.querySelectorAll('#main > section')].map((s) => s.id || s.querySelector('h1, h2')?.textContent || ''))
  expect(order[0]).toContain('Kysy hintaa tai sovi aika')
  expect(order[1]).toBe('lomake')
})

test('service page CTA preselects the service in the form', async ({ page }) => {
  await page.goto(url('/palvelut/kiillotus-ja-vahaus'))
  await ready(page)
  await page.locator('#main section').first().getByRole('link', { name: 'Kysy hintaa' }).click()
  await expect(page).toHaveURL(/yhteystiedot\?palvelu=kiillotus#lomake$/)
  await expect(page.locator('form[data-form="inquiry"] input[value="kiillotus"]')).toBeChecked()
})

test('inquiry form: validation keeps input, demo submission sends nothing and says so', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin) requests.push(r.url())
  })
  const form = page.locator('form[data-form="inquiry"]')
  await form.getByLabel('Merkki ja malli').fill('Toyota Avensis 2015')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-error-summary]')).toBeVisible()
  await expect(form.getByLabel('Merkki ja malli')).toHaveValue('Toyota Avensis 2015')
  await form.locator('label', { hasText: 'Henkilöauto' }).click()
  await form.locator('label', { hasText: 'Kiillotus ja vahaus' }).click()
  await form.getByLabel('Nimi').fill('Testi Asiakas')
  await form.getByLabel('Puhelinnumero').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('no reference to the unrelated bCare Autofiksaamo or its domain', () => {
  const dist = path.resolve('dist')
  const files: string[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(html|js|css|json|xml|txt|svg)$/.test(f)) files.push(p)
    }
  }
  walk(dist)
  for (const f of files) {
    const text = readFileSync(f, 'utf8')
    expect(text, f).not.toContain('autofiksaamo.com')
    expect(text, f).not.toContain('bCare')
  }
})
