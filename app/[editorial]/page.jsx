import { notFound } from 'next/navigation'
import { contactLink } from '../contact.mjs'
import { products } from '../data'
import { articles, brands, infos } from '../editorial'
import { url } from '../seo'
import Shop from '../shop'
import { robotsFor } from '../visibility'

const pages = [...articles, ...brands, ...infos]
export const dynamicParams = false
export const generateStaticParams = () => pages.map(({ slug }) => ({ editorial: slug }))

async function getPage(params) {
  const { editorial } = await params
  const item = pages.find((page) => page.slug === editorial)
  if (!item) notFound()
  return item
}

export async function generateMetadata({ params }) {
  const { slug, seoTitle: title, description } = await getPage(params)
  const path = '/' + slug + '/'
  return {
    title,
    description,
    robots: robotsFor(path),
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: ['/soins.webp'] },
  }
}

function ProductLink({ index, children }) {
  return <a href={'/produits/' + products[index].slug + '/'}>{children}</a>
}

// Garder le texte long hors du code envoyé pour la navigation de la boutique.
const sections = {
  'routine-visage-deliplus': [
    [
      'Devant le miroir',
      'Regardez ce que vous avez déjà dans la salle de bains. Si votre nettoyant vous convient, vous pouvez garder votre flacon et essayer uniquement la crème. Chez Eurovya, les soins se choisissent séparément.',
    ],
    [
      'Deux mots à repérer sur le flacon',
      <>
        En espagnol, « <span lang="es">limpiador</span> » signifie nettoyant et «{' '}
        <span lang="es">hidratante</span> » signifie hydratant. La mention « <span lang="es">facial</span> »
        indique que la formule est destinée au visage. Dans la gamme Deliplus, commencez par le{' '}
        <ProductLink index={0}>gel nettoyant</ProductLink>. La{' '}
        <ProductLink index={3}>crème hydratante</ProductLink> vient ensuite.
      </>,
    ],
    [
      'Quel budget prévoir ?',
      <>
        Comparez les prix à l’unité, puis ajoutez uniquement ce qui manque à votre sélection. Le panier
        indique séparément le coût des soins et la <a href="/livraison-maroc/">livraison estimée au Maroc</a>.
        Une simulation ne réserve aucun produit.
      </>,
    ],
    [
      'Avant de retenir une référence',
      'Le format et la composition peuvent varier selon la version. Quand le produit sera disponible, demandez une photo de l’étiquette pour vérifier la contenance, le mode d’emploi et la liste des ingrédients.',
    ],
  ],
  'lire-etiquette-cosmetique': [
    [
      'Le visage, les mains ou les pieds ?',
      <>
        « <span lang="es">Cara</span> » et « <span lang="es">rostro</span> » désignent le visage, «{' '}
        <span lang="es">manos</span> » les mains et « <span lang="es">pies</span> » les pieds. La mention «{' '}
        <span lang="es">crema de pies</span> » identifie donc une{' '}
        <ProductLink index={1}>crème pour les pieds</ProductLink>, même si le tube ressemble à celui d’une
        crème pour les mains.
      </>,
    ],
    [
      'Le bon geste',
      <>
        « <span lang="es">Modo de empleo</span> » annonce le mode d’emploi. Cherchez ensuite «{' '}
        <span lang="es">aplicar</span> » pour appliquer, « <span lang="es">aclarar</span> » pour rincer et «{' '}
        <span lang="es">sin aclarado</span> » pour un soin sans rinçage. Lisez la phrase entière avant de
        choisir le geste.
      </>,
    ],
    [
      'Concentration et format',
      <>
        Sur une crème à l’urée, 10 % décrit la concentration annoncée. Pour connaître la quantité dans le
        tube, cherchez la valeur en ml ou en g. Utilisez la même unité pour{' '}
        <a href="/comparer-prix-soins-maroc/">comparer deux formats</a>.
      </>,
    ],
    [
      'Le tube et sa fiche',
      <>
        Le nom de la gamme seul ne suffit pas à reconnaître une formule. Vérifiez le nom complet et la liste «{' '}
        <span lang="es">ingredientes</span> » du produit disponible. Les photos de la sélection Eurovya
        restent illustratives.
      </>,
    ],
  ],
  'comparer-prix-soins-maroc': [
    [
      'Ramener les prix à 100 ml',
      'Divisez le prix en DH par le volume en ml, puis multipliez par 100. Prenons deux formats fictifs d’un même soin. Un flacon de 150 ml à 60 DH revient à 40 DH les 100 ml. Celui de 250 ml à 85 DH revient à 34 DH les 100 ml.',
    ],
    [
      'Regarder le total livré',
      <>
        Dans notre simulation, une sélection à 220 DH revient à 255 DH avec les 35 DH de{' '}
        <a href="/livraison-maroc/">livraison estimés</a>. À 249 DH de produits, le port est offert et le
        total est de 249 DH. Les tarifs restent indicatifs avant l’ouverture.
      </>,
    ],
    [
      'Quand garder le petit panier',
      'Si votre sélection vaut 160 DH, le total livré est estimé à 195 DH. Atteindre 249 DH vous ferait dépenser au moins 54 DH de plus. Ajoutez un soin uniquement si vous aviez prévu de l’utiliser.',
    ],
  ],
  'deliplus-maroc': [
    [
      'Pour le visage',
      <>
        Le <ProductLink index={0}>Gel Limpiador</ProductLink> sert à nettoyer la peau. La{' '}
        <ProductLink index={3}>crème Hidratante</ProductLink> sert à l’hydrater. Chaque référence se choisit
        séparément, selon les soins qui font déjà partie de{' '}
        <a href="/routine-visage-deliplus/">votre routine</a>.
      </>,
    ],
    [
      'Pour les pieds',
      <>
        Le tube <ProductLink index={1}>Pure Urea 10 %</ProductLink> est destiné aux pieds secs. Pour
        distinguer cette référence d’une autre crème Deliplus, vérifiez la zone d’application et le
        pourcentage sur le tube.
      </>,
    ],
    [
      'Disponibilité au Maroc',
      'Les prix sont affichés en dirhams à titre indicatif. Vous pouvez enregistrer vos favoris sur cet appareil et demander des précisions sur une référence avant l’ouverture des commandes.',
    ],
  ],
  'dontodent-maroc': [
    [
      'Brillant Weiß ou Brillant Weiss ?',
      <>
        Le caractère allemand « ß » peut s’écrire « ss ». Les deux orthographes désignent le même{' '}
        <ProductLink index={2}>dentifrice Brillant Weiß</ProductLink>. Cherchez aussi la marque Dontodent sur
        le tube.
      </>,
    ],
    [
      'Vérifier la version',
      <>
        Sur une étiquette allemande, « <span lang="de">Zahncreme</span> » désigne un dentifrice. Relevez le
        volume en ml et vérifiez les indications sur l’emballage. Le nom commercial ne garantit pas de
        résultat particulier.
      </>,
    ],
    [
      'Un prix à l’unité',
      <>
        Le tarif en DH affiché sur la fiche est celui d’un seul dentifrice, hors éventuels frais de livraison.
        Avant de <a href="/comparer-prix-soins-maroc/">comparer deux prix</a>, vérifiez que les deux tubes ont
        la même contenance.
      </>,
    ],
  ],
  'livraison-maroc': [
    [
      'Calcul des frais',
      'La simulation ajoute 35 DH pour une sélection inférieure à 249 DH. À partir de 249 DH de soins, les frais estimés passent à zéro. Un panier vide ne génère aucuns frais.',
    ],
    [
      'Du panier au colis',
      'Le carton Eurovya Eurovya est réservé à l’expédition. Les soins sont proposés à l’unité. Le paiement à réception est envisagé à l’ouverture. Les zones desservies, les délais et les conditions de retour restent à confirmer.',
    ],
    [
      'Votre sélection reste sur votre appareil',
      'Ajouter un article au panier ne déclenche ni paiement, ni réservation, ni envoi. Pour nous poser une question, le lien WhatsApp ouvre un message que vous pouvez modifier avant de l’envoyer.',
    ],
  ],
  'a-propos': [
    [
      'Une sélection courte',
      <>
        Nous commençons par les soins <a href="/deliplus-maroc/">Deliplus</a> pour le visage et les pieds et
        par le dentifrice <a href="/dontodent-maroc/">Dontodent</a>. Le <a href="/#journal">journal beauté</a>{' '}
        explique les noms des produits, les gestes et les façons de comparer les formats.
      </>,
    ],
    [
      'Avant l’ouverture',
      'Les photos illustrent la sélection envisagée. Les références, les contenances et les tarifs seront à confirmer sur les produits disponibles. Le panier sert à faire des essais et ne transmet aucune commande.',
    ],
    [
      'Nous écrire',
      <>
        Pour une question sur un produit, indiquez son nom complet dans votre{' '}
        <a href={contactLink(products)} target="_blank" rel="noopener noreferrer">
          message WhatsApp
        </a>
        . Inutile de transmettre votre adresse de livraison ou des informations de paiement pour une demande
        de renseignement.
      </>,
    ],
  ],
}

export default async function Page({ params }) {
  const item = await getPage(params)
  const category = articles.includes(item)
    ? 'Guide beauté'
    : brands.includes(item)
      ? 'Marque'
      : 'Infos pratiques'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Eurovya', item: url('/') },
      { '@type': 'ListItem', position: 2, name: item.label, item: url('/' + item.slug + '/') },
    ],
  }

  return (
    <Shop editorial={item.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <article className="editorial">
        <div className="editorialIntro">
          <div>
            <a href="/">Eurovya</a> / {category}
          </div>
          <h1>{item.title}</h1>
          <p>{item.description}</p>
        </div>
        <div className="editorialBody">
          {sections[item.slug].map(([heading, body]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
      </article>
    </Shop>
  )
}
