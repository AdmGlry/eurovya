import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Plus,
  Search,
  ShoppingBag,
  Truck,
} from 'lucide-react'
import Butterfly from './Butterfly'
import { products as P } from './data'
import { articles, brands, infos } from './editorial'
import { contactLink } from './contact.mjs'

export const categories = ['Tout', 'Visage', 'Pieds', 'Sourire']
export const productUrl = (p) => '/produits/' + p.slug + '/'
export function WhatsApp({ product, cart, floating = false }) {
  const label = floating
    ? 'WhatsApp'
    : cart || product
      ? 'Vérifier la disponibilité sur WhatsApp'
      : 'Un conseil sur WhatsApp ?'
  return (
    <a
      className={floating ? 'wa waFloat' : cart || product ? 'wa primary' : 'wa waInline'}
      aria-label={floating ? 'Contacter Eurovya sur WhatsApp' : label}
      href={contactLink(P, cart, product)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true">
        <path fill="none" stroke="currentColor" d="M4.2 17.1a9.5 9.5 0 1 1 3.2 3.1L2 21.8z" />
        <path
          fill="currentColor"
          d="M7.1 7.3q.7-.9 1.7-.7c.5 0 .6.2.8.6l1 2.2q.2.5-.8 1.5c-.2.2-.2.4 0 .7q1.2 2 3.6 3.1c.3.1.5 0 .7-.2l1-1.2q.2-.4.8-.2l2.2 1.1c.4.2.3 1.1-.1 1.8-1 1.6-2.9 1.6-5.3.4-2.8-1.3-5.2-4.1-5.9-6.1q-.6-1.8.3-3z"
        />
      </svg>
      <span>{label}</span>
    </a>
  )
}

export function Header({ open, count, fav }) {
  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <a className="promo" href="/livraison-maroc/">
        <Truck size={17} />
        Livraison au Maroc · Offerte dès 249 DH
        <span className="sr-only"> selon la simulation avant ouverture</span>
      </a>
      <header>
        <nav aria-label="Navigation principale">
          <button onClick={() => open('categories')}>
            Boutique <ChevronDown size={16} />
          </button>
          <button onClick={() => open('brands')}>
            Marques <ChevronDown size={16} />
          </button>
          <button onClick={() => open('quiz')}>Quiz beauté</button>
          <a href="/#journal">Journal</a>
        </nav>
        <div className="mobile">
          <button aria-label="Menu" onClick={() => open('menu')}>
            <Menu />
          </button>
          <button aria-label="Rechercher" onClick={() => open('search')}>
            <Search />
          </button>
        </div>
        <a className="logo" href="/" aria-label="Eurovya – Accueil">
          <img src="/identite/horizontal.svg" alt="Eurovya" width="670" height="120" />
        </a>
        <div className="icons">
          <button className="desktop" aria-label="Rechercher" onClick={() => open('search')}>
            <Search />
          </button>
          <button aria-label="Favoris" onClick={() => open('fav')}>
            <Heart fill={fav.length ? 'var(--rose)' : 'none'} />
          </button>
          <button
            className="relative"
            aria-label={`Panier, ${count} article${count > 1 ? 's' : ''}`}
            onClick={() => open('cart')}
          >
            <ShoppingBag />
            <sup>{count}</sup>
          </button>
        </div>
      </header>
    </>
  )
}

export function Campaign({ shop, quiz }) {
  return (
    <section className="campaign" aria-label="La sélection Eurovya">
      <div className="photo">
        <picture>
          <source media="(max-width: 760px)" srcSet="/soins-mobile.webp" />
          <img
            fetchPriority="high"
            src="/soins.webp"
            width="1983"
            height="793"
            alt="Crème hydratante, gel nettoyant et crème pour les pieds Deliplus"
          />
        </picture>
        {[
          [3, 49.5, 65],
          [0, 66.4, 39],
          [1, 89.8, 56],
        ].map(([i, x, y]) => (
          <a
            key={i}
            className="pin"
            aria-label={'Voir la fiche ' + P[i].name}
            style={{ '--x': x + '%', '--y': y + '%', '--mobile': 100 - ((100 - x) * 1983) / 1113 + '%' }}
            href={productUrl(P[i])}
          >
            <Plus size={19} />
            <span>
              {P[i].name} · {P[i].price} DH
            </span>
          </a>
        ))}
      </div>
      <div className="story">
        <div className="kicker">
          <Butterfly /> Avant-première
        </div>
        <h1>
          Les pépites d’Europe,
          <br />
          <em>au Maroc.</em>
        </h1>
        <p>Découvrez les soins Deliplus et Dontodent pour le visage, les pieds et le sourire.</p>
        <div className="actions">
          <button className="primary" onClick={() => shop()}>
            Découvrir les soins <ArrowRight size={19} />
          </button>
          <button className="link" onClick={quiz}>
            Faire le quiz
          </button>
        </div>
      </div>
    </section>
  )
}

function Packshot({ item, like, detail = false }) {
  const photo = (
    <img
      className="product"
      src={'/' + item.i + '.webp'}
      alt={item.brand + ' ' + item.name}
      width="627"
      height="627"
      loading={detail ? 'eager' : 'lazy'}
    />
  )
  return (
    <div className="packshot">
      {detail ? (
        photo
      ) : (
        <a href={productUrl(item)} tabIndex={-1}>
          {photo}
        </a>
      )}
      {like(item.i)}
    </div>
  )
}
export function Catalog({ current, brand, cat, filter, like, add }) {
  const list = P.filter((x) => (brand ? x.brand === brand.label : cat === 'Tout' || x.cat === cat))
  return (
    <section id="selection" tabIndex={-1} aria-labelledby="selection-title">
      <div className="sectiontop">
        <h2 id="selection-title">
          {brand ? (
            <>
              Les soins <em>{brand.label}</em>
            </>
          ) : current ? (
            <>
              Tous les <em>soins</em>
            </>
          ) : (
            <>
              Nos coups de <em>cœur</em>
            </>
          )}
        </h2>
        {brand ? (
          <a className="link" href="/#selection">
            Toute la sélection
          </a>
        ) : (
          <div className="filters" role="group" aria-label="Filtrer par catégorie">
            {categories.map((c) => (
              <button key={c} aria-pressed={c === cat} onClick={() => filter(c)}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {list.length} résultat{list.length > 1 ? 's' : ''}
      </p>
      <div className="products">
        {list.map((x) => (
          <article key={x.i}>
            <Packshot item={x} like={like} />
            <a href={productUrl(x)}>
              <small>
                {x.brand} <span>· {x.origin}</span>
              </small>
              <h3>{x.name}</h3>
            </a>
            <div className="price">
              <b>{x.price} DH</b>
              <button aria-label={'Ajouter ' + x.name} onClick={() => add(x.i)}>
                <Plus size={17} /> Ajouter
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="caption">
        <p className="note">
          Avant-première · Prix indicatifs à l’unité et visuels illustratifs. Les commandes ne sont pas encore
          ouvertes.
        </p>
        <WhatsApp />
      </div>
    </section>
  )
}

export function Detail({ item: p, like, add }) {
  return (
    <section className="detail">
      <Packshot item={p} like={like} detail />
      <div className="info">
        <div className="crumb">
          <a href="/#selection">Boutique</a> / <a href={'/' + p.brand.toLowerCase() + '-maroc/'}>{p.brand}</a>{' '}
          / {p.cat}
        </div>
        <small>
          {p.brand} · {p.origin}
        </small>
        <h1>{p.name}</h1>
        <p className="tag">
          {p.tag} <b>{p.price} DH</b>
        </p>
        <p>{p.desc}</p>
        <p className="note">
          Avant-première · Prix indicatif et visuel illustratif. Les commandes ne sont pas encore ouvertes.
        </p>
        <WhatsApp product={p} />
        <button className="outline" onClick={() => add(p.i)}>
          <ShoppingBag size={18} />
          Ajouter au panier · {p.price} DH
        </button>
        <details>
          <summary>Pourquoi ce soin ?</summary>
          {
            [
              'Un gel facile à associer à la crème Hidratante.',
              'Une formule à l’urée pour cibler les zones sèches des pieds.',
              'Un geste simple à intégrer à la routine sourire.',
              'Une crème à appliquer après le nettoyage du visage.',
            ][p.i]
          }
        </details>
        <details>
          <summary>Comment vérifier la référence ?</summary>Demandez une photo de l’emballage et du numéro de
          lot sur WhatsApp. Vérifiez le format et la composition sur le produit disponible.
        </details>
        <details>
          <summary>Livraison et paiement</summary>Le panier simule une livraison au Maroc à 35 DH, offerte dès
          249 DH de produits. Le paiement à réception est envisagé à l’ouverture.{' '}
          <a className="link" href="/livraison-maroc/">
            En savoir plus
          </a>
        </details>
        <a
          className="link"
          href={'/' + articles[p.cat === 'Visage' ? 0 : p.cat === 'Pieds' ? 1 : 2].slug + '/'}
        >
          Lire le guide beauté <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  )
}
export function Discovery({ quiz }) {
  return (
    <>
      <section className="ritual">
        <img src="/rituel.webp" alt="" width="1152" height="768" loading="lazy" />
        <div>
          <Butterfly />
          <h2>
            Un soin pour <em>vous.</em>
          </h2>
          <p>
            Nettoyer, hydrater ou prendre soin de votre sourire ? Un geste à choisir, un soin à découvrir.
          </p>
          <button className="primary" onClick={quiz}>
            Faire le quiz beauté <ArrowRight size={18} />
          </button>
        </div>
      </section>
      <section id="journal">
        <h2>
          Le journal <em>beauté</em>
        </h2>
        <div>
          {articles.map((item, i) => (
            <a key={item.slug} href={'/' + item.slug + '/'}>
              <small>
                0{i + 1} &nbsp; / &nbsp; {item.label}
              </small>
              <h3>{item.title}</h3>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <section className="answers">
        <div>
          <h2>
            Le colis <em>L’Envol</em>
          </h2>
          <details>
            <summary>Quand pourrai-je commander ?</summary>La boutique est en avant-première. Contactez-nous
            pour vérifier le prix et la disponibilité d’un soin. Le panier ne réserve aucun article.
          </details>
          <details>
            <summary>Que contient le colis ?</summary>Les soins se choisissent à l’unité. Nous travaillons sur
            un carton d’expédition dont les ailes se déplient pour révéler une carte à poser sur votre
            coiffeuse.
          </details>
          <details>
            <summary>Comment se passera la livraison ?</summary>La simulation prévoit 35 DH de livraison au
            Maroc, offerts dès 249 DH de soins. Le paiement à la livraison est envisagé.{' '}
            <a className="link" href="/livraison-maroc/">
              Détails
            </a>
          </details>
          <details>
            <summary>Comment vérifier l’origine d’un soin ?</summary>Demandez une photo de l’étiquette, du
            numéro de lot et un justificatif de provenance sur WhatsApp avant de choisir.
          </details>
          <WhatsApp />
        </div>
        <figure>
          <img
            src="/colis.webp"
            alt="Maquette L’Envol, carton prune ouvert sur un porte-carte papillon rose"
            loading="lazy"
            width="1152"
            height="768"
          />
          <figcaption>Maquette du colis d’expédition</figcaption>
        </figure>
      </section>
    </>
  )
}

export function Footer({ shop, quiz }) {
  return (
    <footer>
      <div className="signature">
        <a href="/">
          <img src="/identite/principal.svg" alt="Eurovya" width="526" height="320" />
        </a>
        <p lang="en">From Europe, with love.</p>
      </div>
      <div>
        <h3>Boutique</h3>
        <button onClick={() => shop()}>Tous les soins</button>
        {brands.map((b) => (
          <a key={b.slug} href={'/' + b.slug + '/'}>
            {b.label}
          </a>
        ))}
      </div>
      <div>
        <h3>Eurovya</h3>
        <a href="/a-propos/">À propos</a>
        <button onClick={quiz}>Quiz beauté</button>
        <a href="/#journal">Journal beauté</a>
      </div>
      <div>
        <h3>Une question ?</h3>
        <a href={'/' + infos[0].slug + '/'}>Livraison au Maroc</a>
        <a href={contactLink(P)} target="_blank" rel="noopener noreferrer">
          WhatsApp <ArrowUpRight size={16} />
        </a>
        <span>+212 712 340 111</span>
      </div>
      <p>© Eurovya Maroc · Avant-première · Prix et visuels indicatifs</p>
    </footer>
  )
}
