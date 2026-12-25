import { articles, brands, infos } from '../app/editorial.js'
import assert from 'node:assert/strict'
import { readFileSync as read } from 'node:fs'
import { products } from '../app/data.js'
import { preview, indexable } from '../app/visibility.js'
import { url } from '../app/seo.js'
const file = (f) => read('out/' + f, 'utf8')
const sitemap = file('sitemap.xml')
assert.equal(file('robots.txt').includes(url('/sitemap.xml')), !preview)
const titles = new Set()
for (const path of [
  '',
  ...[...articles, ...brands, ...infos].map((item) => item.slug + '/'),
  ...products.map((p) => 'produits/' + p.slug + '/'),
]) {
  const page = file(path + 'index.html'),
    canonical = url('/' + path)
  assert.equal(sitemap.includes('<loc>' + canonical + '</loc>'), indexable('/' + path))
  assert(page.includes('rel="canonical" href="' + canonical + '"'))
  assert.equal(page.match(/<h1[ >]/g)?.length, 1)
  assert(page.includes('name="description"'))
  const title = page.match(/<title>(.+?)<\/title>/)[1]
  assert(!titles.has(title))
  titles.add(title)
  if (path.startsWith('produits')) {
    const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
    assert.equal(data.url, canonical)
    assert.equal(data.offers, undefined)
    assert(file('index.html').includes('href="/' + path + '"'))
  }
  assert.equal(page.includes('noindex'), !indexable('/' + path))
}
console.log('SEO checks passed:', titles.size)
