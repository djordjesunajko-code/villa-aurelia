import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const pages = JSON.parse(await readFile(new URL('../src/page-meta.json', import.meta.url), 'utf8'))
const template = await readFile('dist/index.html', 'utf8')
const base = process.env.VITE_BASE_PATH || '/'
const site = process.env.VILLA_SITE_URL
const fallback = ['Page unavailable | Villa Aurelia', 'The requested page could not be found.', 'villa']

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function html(path, [title, description, photo]) {
  const image = `${base}images/${photo}.webp`
  const page = path === '/' ? base : `${base}${path.slice(1)}/`
  const canonical = site && new URL(page, site).href
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(title))
    .replace(/(property="og:description" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(description))
    .replace(/(property="og:image" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(site ? new URL(image, site).href : image))
    .replace(/(property="og:image:alt" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(photo === 'hero' ? 'An imagined Italian villa and infinity pool on Lake Como' : `${title.split(' | ')[0]} at the fictional Villa Aurelia`))
    .replace('</head>', [
      path === '/' ? `<link rel="preload" as="image" href="${escapeHtml(base + 'images/hero-portrait.webp')}" media="(max-width: 560px)"><link rel="preload" as="image" imagesrcset="${escapeHtml(base + 'images/hero-small.webp')} 960w, ${escapeHtml(base + 'images/hero.webp')} 1672w" imagesizes="100vw" media="(min-width: 561px)">` : '',
      canonical && path !== '/404' ? `<link rel="canonical" href="${escapeHtml(canonical)}"><meta property="og:url" content="${escapeHtml(canonical)}">` : '',
      path === '/404' ? '<meta name="robots" content="noindex">' : '',
      '</head>',
    ].join(''))
}

for (const [path, meta] of Object.entries(pages)) {
  const directory = join('dist', path.slice(1))
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html(path, meta))
}

await writeFile('dist/404.html', html('/404', fallback))
if (site) {
  const urls = Object.keys(pages).map(path => new URL(path === '/' ? base : `${base}${path.slice(1)}/`, site).href)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${escapeHtml(url)}</loc></url>`).join('')}</urlset>`
  await writeFile('dist/sitemap.xml', sitemap)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${new URL(base + 'sitemap.xml', site).href}\n`)
}
