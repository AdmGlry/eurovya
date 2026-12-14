import {indexable} from './visibility'
import {products} from './data'
import {url} from './seo'
export const dynamic='force-static'
export default function sitemap(){return ['/',...products.map(p=>'/produits/'+p.slug+'/')].filter(indexable).map(path=>({url:url(path)}))}
