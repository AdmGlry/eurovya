import Shop from './shop'
import { products } from './data'
import { url } from './seo'
export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: 'Eurovya | Soins européens au Maroc', images: ['/soins.webp'] },
}
export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Eurovya', url: url('/'), logo: url('/identite/principal.svg') },
      { '@type': 'WebSite', name: 'Eurovya', url: url('/'), inLanguage: 'fr' },
      {
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: url('/produits/' + p.slug + '/'),
        })),
      },
    ],
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Shop />
    </>
  )
}
