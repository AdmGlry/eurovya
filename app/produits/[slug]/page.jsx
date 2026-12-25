import { robotsFor } from '../../visibility'
import Shop from '../../shop'
import { products } from '../../data'
import { url } from '../../seo'
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }))
async function get(params) {
  let { slug } = await params
  return products.find((p) => p.slug === slug)
}
export async function generateMetadata({ params }) {
  const p = await get(params),
    path = '/produits/' + p.slug + '/',
    title = p.brand + ' ' + p.name + ' au Maroc | Eurovya'
  return {
    robots: robotsFor(path),
    title,
    description: p.desc,
    alternates: { canonical: path },
    openGraph: { title, description: p.desc, url: path, images: ['/' + p.i + '.webp'] },
  }
}
export default async function Page({ params }) {
  const p = await get(params),
    path = '/produits/' + p.slug + '/'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    brand: { '@type': 'Brand', name: p.brand },
    image: url('/' + p.i + '.webp'),
    description: p.desc,
    url: url(path),
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      ['Eurovya', '/'],
      [p.brand, '/' + p.brand.toLowerCase() + '-maroc/'],
      [p.name, path],
    ].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(href) })),
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />
      <Shop initial={p.i} />
    </>
  )
}
