import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { inflateRawSync } from 'node:zlib'
import { createHash } from 'node:crypto'

const require = createRequire(import.meta.url)
const sharpDir = readdirSync('node_modules/.pnpm').find(name => name.startsWith('sharp@'))
const sharp = require(resolve(`node_modules/.pnpm/${sharpDir}/node_modules/sharp`))
const records = JSON.parse(readFileSync('app/data/beneficios.json', 'utf8'))
const out = 'public/images/beneficios'
mkdirSync(out, { recursive: true })
mkdirSync('.cache', { recursive: true })
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"')
const norm = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')
async function get(url) {
  if (!url.startsWith('https://')) throw new Error('Solo HTTPS')
  const res = await fetch(url, { signal: AbortSignal.timeout(18000), headers: { 'User-Agent': 'BeeDevelopers-local-asset-review/1.0' } })
  if (!res.ok || !res.url.startsWith('https://')) throw new Error(`HTTP ${res.status}`)
  const bytes = Buffer.from(await res.arrayBuffer())
  if (bytes.length > 12_000_000) throw new Error('Archivo demasiado grande')
  return { bytes, url: res.url, type: res.headers.get('content-type') || '' }
}
function embeddedPng(bytes) {
  if (bytes.readUInt32LE(0) === 0x04034b50) {
    // Leer solo PNG del ZIP, sin extraer rutas ni ejecutar contenido.
    for (let i = 0; i < bytes.length - 46; i++) {
      if (bytes.readUInt32LE(i) !== 0x02014b50) continue
      const nameLen = bytes.readUInt16LE(i + 28)
      const name = bytes.subarray(i + 46, i + 46 + nameLen).toString()
      if (!/\.png$/i.test(name) || name.includes('__MACOSX')) continue
      const offset = bytes.readUInt32LE(i + 42)
      const start = offset + 30 + bytes.readUInt16LE(offset + 26) + bytes.readUInt16LE(offset + 28)
      const data = bytes.subarray(start, start + bytes.readUInt32LE(i + 20))
      return bytes.readUInt16LE(i + 10) === 8 ? inflateRawSync(data, { maxOutputLength: 20_000_000 }) : data
    }
    throw new Error('ZIP sin PNG')
  }
  if (bytes.readUInt32LE(0) === 0x00010000) {
    const count = bytes.readUInt16LE(4)
    const frames = Array.from({ length: count }, (_, i) => {
      const index = 6 + i * 16
      return { size: bytes[index] || 256, length: bytes.readUInt32LE(index + 8), offset: bytes.readUInt32LE(index + 12) }
    }).sort((a, b) => b.size - a.size)
    for (const frame of frames) {
      const data = bytes.subarray(frame.offset, frame.offset + frame.length)
      if (data.subarray(1, 4).toString() === 'PNG') return data
    }
    throw new Error('ICO sin trama PNG; se conserva el icono genérico')
  }
  return bytes
}
const previous = (() => { try { return JSON.parse(readFileSync('app/data/logosBeneficios.json', 'utf8')) } catch { return {} } })()
const manifest = previous.logos || {}
const failures = previous.pendientes || {}
async function save(key, page, asset, provenance = 'Sitio oficial de la marca') {
  const result = await get(asset)
  if (/text\/html/.test(result.type)) throw new Error('La descarga devolvió HTML')
  let input
  try { input = sharp(embeddedPng(result.bytes), { density: 192, limitInputPixels: 20_000_000 }) }
  catch (error) {
    // ICO oficiales antiguos: decodificar únicamente la trama bitmap de 32 bits.
    const bytes = result.bytes
    if (bytes.readUInt32LE(0) !== 0x00010000) throw error
    const frames = Array.from({ length: bytes.readUInt16LE(4) }, (_, i) => 6 + i * 16)
      .sort((a, b) => (bytes[b] || 256) - (bytes[a] || 256))
    const index = frames.find(index => {
      const offset = bytes.readUInt32LE(index + 12)
      return bytes.readUInt32LE(offset) === 40 && bytes.readUInt16LE(offset + 14) === 32
    })
    if (index === undefined) throw error
    const offset = bytes.readUInt32LE(index + 12)
    const width = bytes.readInt32LE(offset + 4)
    const height = Math.abs(bytes.readInt32LE(offset + 8)) / 2
    if (width < 1 || width > 512 || height < 1 || height > 512) throw error
    const rgba = Buffer.alloc(width * height * 4)
    const start = offset + 40
    const hasAlpha = Array.from({ length: width * height }, (_, n) => bytes[start + n * 4 + 3]).some(Boolean)
    const maskStart = start + width * height * 4
    const maskStride = Math.ceil(width / 32) * 4
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const src = start + ((height - y - 1) * width + x) * 4
      const dst = (y * width + x) * 4
      rgba[dst] = bytes[src + 2]; rgba[dst + 1] = bytes[src + 1]; rgba[dst + 2] = bytes[src]
      const transparent = bytes[maskStart + (height - y - 1) * maskStride + Math.floor(x / 8)] & (128 >> (x % 8))
      rgba[dst + 3] = hasAlpha ? bytes[src + 3] : transparent ? 0 : 255
    }
    input = sharp(rgba, { raw: { width, height, channels: 4 } })
  }
  // Retirar solo margen vacío de wordmarks; conservar el símbolo completo.
  if (key === 'microsoft-365' || key === 'map') input = input.trim()
  const png = await input
    .resize(256, 256, { fit: 'inside', withoutEnlargement: true }).png().toBuffer()
  const info = await sharp(png).metadata()
  if ((info.width ?? 0) < 24 || (info.height ?? 0) < 24) throw new Error('Icono demasiado pequeño')
  writeFileSync(`${out}/${key}.png`, png)
  manifest[key] = { path: `/images/beneficios/${key}.png`, paginaOrigen: page, recursoOrigen: result.url.split('?')[0], procedencia: provenance, descarga: new Date().toISOString().slice(0, 10), sha256: createHash('sha256').update(png).digest('hex'), width: info.width, height: info.height }
  delete failures[key]
}
async function official(key, page, asset) {
  try {
    if (manifest[key] && !process.argv.includes('--refresh') && (!asset || manifest[key].recursoOrigen === asset.split('?')[0])) return
    if (asset) { await save(key, page, asset); console.log(`OK ${key}`); return }
    const result = await get(page)
    const html = result.bytes.toString('utf8')
    const icons = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]).flatMap(tag => {
      const rel = tag.match(/\brel\s*=\s*["']([^"']+)["']/i)?.[1] || ''
      const href = tag.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1]
      if (!href || !/icon/i.test(rel) || /mask-icon/i.test(rel)) return []
      const sizes = tag.match(/\bsizes\s*=\s*["']([^"']+)/i)?.[1] || ''
      return [{ url: new URL(decode(href), result.url).href, score: /apple-touch/.test(rel) ? 500 : /192|180|256|512/.test(sizes) ? 400 : /png|svg/.test(href) ? 200 : 0 }]
    }).sort((a, b) => b.score - a.score)
    icons.push({ url: new URL('/favicon.ico', result.url).href, score: -1 })
    for (const icon of icons) {
      try { await save(key, page, icon.url, 'Icono de marca enlazado por su sitio oficial'); console.log(`OK ${key}`); return } catch { /* Probar el siguiente recurso enlazado. */ }
    }
    throw new Error('No se encontró un icono decodificable en la página oficial')
  } catch (error) { failures[key] = { pagina: page, motivo: error.message }; console.log(`PENDIENTE ${key}: ${error.message}`) }
}

const sources = [
  ['ug', 'https://www.ugto.mx/imagenug/escudo-ug', 'https://www.ugto.mx/images/guia-imagen/escudo-ug/escudo-png.zip'],
  ['microsoft-365', 'https://news.microsoft.com/microsoft365_logo_horiz_c-gray_rgb/', 'https://msftstories.thesourcemediaassets.com/2019/11/Microsoft365_logo_horiz_c-gray_rgb.png'],
  ['microsoft', 'https://news.microsoft.com/presskits/microsoft365/?section=images', 'https://msftstories.thesourcemediaassets.com/2017/03/cropped-microsoft_logo_element-215x215.png'],
  ['youtube', 'https://www.youtube.com/'],
  ['autodesk', 'https://www.autodesk.com/'],
  ['solidworks', 'https://www.solidworks.com/'],
  ['unity', 'https://unity.com/'],
  ['notion', 'https://www.notion.com/'],
  ['obsidian', 'https://obsidian.md/'],
  ['jetbrains', 'https://www.jetbrains.com/'],
  ['apple', 'https://www.apple.com/'],
  ['github', 'https://education.github.com/pack'],
  ['student-beans', 'https://www.studentbeans.com/mx', 'https://cdn.studentbeans.com/static/web/assets/images/sb_dark_logo.svg'],
  ['ado', 'https://www.ado.com.mx/'],
  ['inah', 'https://www.inah.gob.mx/'],
  ['adobe', 'https://helpx.adobe.com/'],
  ['spotify', 'https://newsroom.spotify.com/media-kit/logo-and-brand-assets/', 'https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Primary_Logo_RGB_Green.png'],
  ['apple-music', 'https://music.apple.com/'],
  ['discord', 'https://discord.com/'],
  ['figma', 'https://www.figma.com/'],
  ['framer', 'https://www.framer.com/'],
  ['webflow', 'https://webflow.com/'],
  ['onshape', 'https://www.onshape.com/'],
  ['sketchup', 'https://www.sketchup.com/'],
  ['wolfram', 'https://www.wolfram.com/'],
  ['google-one', 'https://one.google.com/'],
  ['perplexity', 'https://www.perplexity.ai/'],
  ['lovable', 'https://lovable.dev/brand', 'https://lovablebrand.lovable.app/logos/logomark-color-2x.png'],
  ['runway', 'https://runwayml.com/'],
  ['grammarly', 'https://www.grammarly.com/'],
  ['azure', 'https://azure.microsoft.com/'],
  ['google-cloud', 'https://cloud.google.com/'],
  ['aws', 'https://aws.amazon.com/'],
  ['samsung', 'https://www.samsung.com/'],
  ['lenovo', 'https://www.lenovo.com/'],
  ['nike', 'https://www.nike.com/'],
  ['etn', 'https://etn.com.mx/'],
  ['odm', 'https://odm.com.mx/'],
  ['primera-plus', 'https://www.primeraplus.com.mx/', 'https://primera-plus.s3.amazonaws.com/uploads/image/file/295/logo_web.webp'],
  ['inbal', 'https://inba.gob.mx/', 'https://inba.gob.mx/inba2024/images/logo-inba.png'],
  ['map', 'https://www.map.cdmx.gob.mx/', 'https://www.map.cdmx.gob.mx/themes/base/assets/images/logos/Logo_Dependencia.png'],
  ['quillbot', 'https://quillbot.com/'],
  ['nubia', 'https://www.nubia.com/'],
  ['plaud', 'https://www.plaud.ai/'],
  ['emirates', 'https://www.emirates.com/'],
  ['chani', 'https://www.chani.com/'],
  ['jetpac', 'https://www.jetpacglobal.com/'],
  ['mcafee', 'https://www.mcafee.com/'],
  ['nas', 'https://nas.io/'],
  ['sweat', 'https://sweat.com/'],
  ['ubisoft', 'https://www.ubisoft.com/'],
  ['stylevana', 'https://www.stylevana.com/'],
  ['muscle-booster', 'https://musclebooster.fitness/'],
]
// Iconos de aplicaciones enlazados en la página oficial Microsoft 365.
try {
  const html = (await get('https://www.microsoft.com/microsoft-365')).bytes.toString('utf8')
  for (const tag of [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0])) {
    const alt = tag.match(/\balt="([^"]*)"/i)?.[1] || ''
    const src = tag.match(/\bsrc="([^"]+)"/i)?.[1]
    for (const app of ['Word', 'Excel', 'PowerPoint', 'Teams', 'OneDrive', 'Forms']) {
      if (src && new RegExp(`(?:aplicaci[oó]n|app|icon).*${app}`, 'i').test(alt) && !sources.some(item => item[0] === `ms-${app.toLowerCase()}`)) sources.push([`ms-${app.toLowerCase()}`, 'https://www.microsoft.com/microsoft-365', decode(src)])
    }
  }
} catch { /* Conservar el logo del proveedor si falta un recurso de aplicación. */ }
// Concurrencia limitada; no se ejecuta JavaScript de los sitios descargados.
const pending = [...sources]
await Promise.all(Array.from({ length: 5 }, async () => { while (pending.length) await official(...pending.shift()) }))

const pack = (await get('https://education.github.com/pack')).bytes.toString('utf8')
const partners = [...pack.matchAll(/<h3 id="([^"]+)" class="sr-only">([^<]+)<\/h3>[\s\S]*?<img\b[^>]*src="([^"]+)"/g)].map(match => ({ key: match[1], nombre: decode(match[2]), url: new URL(decode(match[3]), 'https://education.github.com').href }))
const aliases = { 'GitHub Pro': 'github', 'GitHub Copilot Student': 'githubcopilot', 'GitHub Codespaces': 'githubcodespaces', 'GitHub Campus Experts': 'github', 'Microsoft Azure (18+)': 'microsoftazure', 'Namecheap .me': 'namecheap', 'Namecheap SSL': 'namecheap', 'GitLens / GitKraken Student': 'gitkraken', 'GitKraken Desktop': 'gitkraken', 'MongoDB Atlas': 'mongodb', 'Zyte Scrapy Cloud': 'scrapinghub', 'Icons8': 'icons8', 'Adafruit IO+': 'adafruit', 'Doppler Team': 'doppler', 'ToDiagram Pro': 'todiagram', 'Themeisle Neve': 'themeisle', 'Xojo Pro': 'xojo', 'Vaadin Pro': 'vaadin', '.TECH domains': 'tech', 'Tower Git Client': 'tower' }
const assignments = {}
for (const record of records.filter(item => item.estado === 'github_pack')) {
  const wanted = norm(aliases[record.nombre] || record.nombre)
  const partner = partners.find(item => norm(item.key) === wanted || norm(item.nombre) === wanted) || partners.find(item => wanted.startsWith(norm(item.nombre)) && norm(item.nombre).length > 3)
  if (!partner) { failures[record.id] = { pagina: 'https://education.github.com/pack', motivo: 'No se identificó de forma inequívoca el logo del socio' }; continue }
  const key = `pack-${partner.key}`
  assignments[record.id] = key
  if (manifest[key]) continue
  try { await save(key, 'https://education.github.com/pack', partner.url, 'Logo del socio publicado por GitHub Education en su catálogo oficial'); console.log(`OK ${key}`) }
  catch (error) { failures[key] = { pagina: 'https://education.github.com/pack', motivo: error.message } }
}
const marketplaceAssignments = {}
for (const page of ['https://www.studentbeans.com/mx/trending-discounts', 'https://www.studentbeans.com/student-discount/mx/brands']) {
  const html = (await get(page)).bytes.toString('utf8')
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]).filter(tag => /offer-tile-logo/.test(tag))
  for (const tag of images) {
    const name = decode(tag.match(/\balt="([^"]+)"/)?.[1] || '')
    const asset = decode(tag.match(/\bsrc="([^"]+)"/)?.[1] || '')
    const matches = records.filter(item => (item.estado === 'marketplace_por_validar' || item.id === 'puma-mexico-estudiantes-5-6') && norm(item.nombre) === norm(name))
    if (!matches.length) continue
    const key = `beans-${norm(name)}`
    try {
      if (!manifest[key]) await save(key, page, asset, 'Logo de marca enlazado por Student Beans México en su directorio oficial')
      for (const match of matches) marketplaceAssignments[match.id] = key
    } catch (error) { failures[key] = { pagina: page, motivo: error.message } }
  }
}
if (manifest['pack-microsoft']) delete failures.azure
writeFileSync('app/data/logosBeneficios.json', `${JSON.stringify({ logos: manifest, sociosGitHub: assignments, marcasStudentBeans: marketplaceAssignments, pendientes: failures }, null, 2)}\n`)
console.log(`TOTAL: ${Object.keys(manifest).length} PNG; ${Object.keys(failures).length} pendientes`)
