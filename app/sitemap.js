import { indexable } from './visibility'
import { products } from './data'
import { articles, brands, infos } from './editorial'
import { url } from './seo'
export const dynamic = 'force-static'
export default function sitemap() {
  return [
    '/',
    ...products.map((p) => '/produits/' + p.slug + '/'),
    ...[...articles, ...brands, ...infos].map((item) => '/' + item.slug + '/'),
  ]
    .filter(indexable)
    .map((path) => ({ url: url(path) }))
}
