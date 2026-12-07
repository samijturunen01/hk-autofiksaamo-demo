// Trace the HK Autofiksaamo sign: blue lettering + grey extrusion shadow, same coordinate system.
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import path from 'node:path'
const proj = process.cwd()
const require = createRequire(path.join(proj, 'package.json'))
const sharp = require('sharp')
const potrace = require('potrace')
const { pathToFileURL } = await import('node:url'); const { colorMask, parseHex } = await import(pathToFileURL(path.join(proj, 'scripts/brand-trace.mjs')).href)
const [file, outDir] = process.argv.slice(2)
const region = { left: 1040, top: 60, width: 3440, height: 790 }
const SCALE = 1
const { data, info } = await sharp(file).ensureAlpha().extract(region).raw().toBuffer({ resolveWithObject: true })
const blue = colorMask(data, 4, parseHex('#4084DB'), 62)
const grey = colorMask(data, 4, parseHex('#8D9DB3'), 48)
// shadow layer = grey ∪ blue (no hairline gaps under the letters); phone digits are below y≈300 at x>640 → limit grey to x<540 (HK part)
const shadow = Buffer.alloc(blue.length)
for (let p = 0; p < blue.length; p++) { const x = p % info.width, y = Math.floor(p / info.width); shadow[p] = x < 1080 ? Math.min(grey[p], blue[p]) : 255 }
// lettering: drop anything below y=300 for x>=540 (phone number zone)
for (let p = 0; p < blue.length; p++) { const x = p % info.width, y = Math.floor(p / info.width); if (x >= 1080 && y > 600) blue[p] = 255 }
async function tr(mask) {
  const big = await sharp(mask, { raw: { width: info.width, height: info.height, channels: 1 } }).resize(info.width * SCALE, info.height * SCALE, { kernel: 'lanczos3' }).blur(1.2).png().toBuffer()
  const svg = await new Promise((res, rej) => potrace.trace(big, { threshold: 128, turdSize: 120, optTolerance: 0.9, alphaMax: 1 }, (e, s) => (e ? rej(e) : res(s))))
  return [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1].replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n))))).join(' ')
}
const dShadow = await tr(shadow), dBlue = await tr(blue)
// tight viewBox from mask bbox
let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0
for (const m of [shadow, blue]) for (let p = 0; p < m.length; p++) if (m[p] < 128) { const x = p % info.width, y = Math.floor(p / info.width); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
const pad = 4, vb = [(x0 - pad) * SCALE, (y0 - pad) * SCALE, (x1 - x0 + 2 * pad) * SCALE, (y1 - y0 + 2 * pad) * SCALE]
const mk = (sh, bl) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" role="img" aria-label="HK Autofiksaamo">${sh ? `<path fill="${sh}" fill-rule="evenodd" d="${dShadow}"/>` : ''}<path fill="${bl}" fill-rule="evenodd" d="${dBlue}"/></svg>\n`
writeFileSync(path.join(outDir, 'logo.svg'), mk('#8D9DB3', '#4084DB'))
writeFileSync(path.join(outDir, 'logo-white.svg'), mk('#8FA6C8', '#FFFFFF'))
writeFileSync(path.join(outDir, 'paths.json'), JSON.stringify({ viewBox: vb, shadow: dShadow, letters: dBlue }))
await sharp(Buffer.from(mk('#8D9DB3', '#4084DB'))).resize({ width: 1700 }).flatten({ background: '#ffffff' }).png().toFile(path.join(outDir, '..', 'logo-preview.png'))
console.log('viewBox', vb, 'bytes', dShadow.length + dBlue.length)
