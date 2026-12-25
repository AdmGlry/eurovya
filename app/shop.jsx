'use client'
import { useEffect, useState, useRef } from 'react'
import { Heart, X, ArrowRight, Plus, Minus, Truck, ChevronRight, Check } from 'lucide-react'
import { amounts, recommend } from './offer.mjs'
import { products as P } from './data'
import { brands } from './editorial'
import { findProducts } from './search.mjs'
import {
  Campaign,
  Detail,
  Header,
  Footer,
  Catalog,
  Discovery,
  WhatsApp,
  productUrl,
  categories,
} from './Storefront'
import Butterfly from './Butterfly'

const titles = {
  menu: 'Menu',
  categories: 'La boutique',
  brands: 'Les marques',
  cart: 'Mon panier',
  search: 'Recherche',
  fav: 'Mes favoris',
  quiz: 'Mon quiz beauté',
}
function useSelection() {
  const [cart, set] = useState(P.map(() => 0)),
    [fav, favorite] = useState([]),
    [ready, start] = useState(false)
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.eurovya)
      set(P.map(({ i }) => (Number.isSafeInteger(data.cart?.[i]) && data.cart[i] > 0 ? data.cart[i] : 0)))
      if (Array.isArray(data.fav)) favorite(P.map((x) => x.i).filter((i) => data.fav.includes(i)))
    } catch {}
    start(true)
  }, [])
  useEffect(() => {
    if (ready)
      try {
        localStorage.eurovya = JSON.stringify({ cart, fav })
      } catch {}
  }, [cart, fav, ready])
  return { cart, set, fav, favorite }
}
function Drawer({ panel, close, children, cart }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!panel) {
      d.close()
      return
    }
    d.showModal()
    d.querySelector('.drawerBody').scrollTop = 0
    d.querySelector(panel === 'search' ? 'input' : 'button')?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [panel])
  return (
    <dialog
      ref={ref}
      aria-labelledby="drawer-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current && e.clientX < ref.current.getBoundingClientRect().left) close()
      }}
    >
      <div className="head">
        <h2 id="drawer-title">{titles[panel]}</h2>
        <button aria-label="Fermer" onClick={close}>
          <X />
        </button>
      </div>
      <div className="drawerBody">{children}</div>
      {panel === 'cart' && cart.some((q) => q > 0) && (
        <div className="cartContact">
          <WhatsApp cart={cart} />
          <p className="note">Vérifiez votre message avant de l’envoyer. Aucun achat ne sera effectué.</p>
        </div>
      )}
    </dialog>
  )
}

function Basket({ cart, row, shop, offer, apply, added }) {
  const { subtotal, shipping, due, count } = amounts(P, cart)
  if (!count)
    return (
      <>
        <p>Votre panier est vide.</p>
        <button className="primary" onClick={() => shop()}>
          Découvrir les soins
        </button>
      </>
    )
  return (
    <>
      <div className="progress">
        {added ? (
          <div key={added.id} role="status">
            <Butterfly flight />
            Dans votre panier · {added.name}
          </div>
        ) : null}
        <div>
          <Truck size={20} />
          {shipping ? 'Encore ' + (249 - subtotal) + ' DH pour la livraison offerte' : 'Livraison offerte'}
        </div>
        <progress aria-label="Livraison offerte dès 249 DH" value={Math.min(249, subtotal)} max="249" />
      </div>
      {P.filter((x) => cart[x.i]).map(row)}
      <dl className="totals">
        <div>
          <dt>Sous-total</dt>
          <dd>{subtotal} DH</dd>
        </div>
        <div>
          <dt>Livraison au Maroc</dt>
          <dd>{shipping ? shipping + ' DH' : 'Offerte'}</dd>
        </div>
        <div aria-live="polite">
          <dt>Total indicatif</dt>
          <dd>{due} DH</dd>
        </div>
      </dl>
      <p className="note">
        Simulation uniquement. Les commandes ne sont pas encore ouvertes. Le paiement à la livraison est
        envisagé à l’ouverture.
      </p>
      {offer && (
        <aside className="offer">
          <h3>{offer.title}</h3>
          {offer.items.map((x) => (
            <a key={x.i} href={productUrl(x)}>
              <img alt="" src={'/' + x.i + '.webp'} />
              {x.name} · {x.price} DH
            </a>
          ))}
          {offer.free && <p>Les 35 DH de livraison sont déduits du nouveau total.</p>}
          <p>
            Nouveau total livré · <b>{offer.after.due} DH</b>
          </p>
          <button className="outline" onClick={apply}>
            Ajouter pour {offer.extra} DH de plus
          </button>
        </aside>
      )}
      <button className="link" onClick={() => shop()}>
        Continuer ma sélection
      </button>
    </>
  )
}

export default function Shop({ initial, editorial, children }) {
  const [panel, show] = useState(''),
    [cat, filter] = useState('Tout'),
    [q, query] = useState(''),
    [choice, choose] = useState(null),
    [added, confirm] = useState(null)
  const { cart, set, fav, favorite } = useSelection()
  const p = P[initial],
    brand = brands.find((b) => b.slug === editorial)
  const { count } = amounts(P, cart)
  const offer = recommend(P, cart)
  useEffect(() => {
    const c = new URLSearchParams(location.search).get('soins')
    if (categories.includes(c)) filter(c)
  }, [])
  const results = findProducts(P, q)
  const match = choice === null ? null : P[[0, 3, 1, 2][choice]]
  function open(name) {
    if (name === 'quiz') choose(null)
    confirm(null)
    show(name)
  }
  function close() {
    open('')
  }
  function quiz() {
    open('quiz')
  }
  function shop(c = 'Tout') {
    if (editorial) {
      location.href = '/' + (c === 'Tout' ? '' : '?soins=' + c) + '#selection'
      return
    }
    filter(c)
    close()
    requestAnimationFrame(() => {
      const section = document.getElementById('selection')
      section.focus({ preventScroll: true })
      section.scrollIntoView()
    })
  }
  function change(i, v) {
    set((c) => c.map((a, j) => (i === j ? Math.max(0, a + v) : a)))
    confirm(v > 0 ? { id: Date.now(), name: P[i].name } : null)
  }
  function add(i) {
    change(i, 1)
    show('cart')
  }
  function like(i) {
    const saved = fav.includes(i)
    return (
      <button
        className="like"
        aria-label={'Favori ' + P[i].name}
        aria-pressed={saved}
        onClick={() => favorite(saved ? fav.filter((j) => j !== i) : [...fav, i])}
      >
        <Heart size={20} fill={saved ? 'currentColor' : 'none'} />
      </button>
    )
  }
  function row(x) {
    return (
      <div className="row" key={x.i}>
        <a href={productUrl(x)}>
          <img src={'/' + x.i + '.webp'} alt="" />
          <span>
            <small>{x.brand}</small>
            {x.name}
            <b>{x.price} DH</b>
          </span>
        </a>
        {cart[x.i] ? (
          <div className="qty">
            <button aria-label={'Retirer une unité de ' + x.name} onClick={() => change(x.i, -1)}>
              <Minus size={16} />
            </button>
            {cart[x.i]}
            <button aria-label={'Ajouter une unité de ' + x.name} onClick={() => change(x.i, 1)}>
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button className="circle" aria-label={'Ajouter ' + x.name} onClick={() => change(x.i, 1)}>
            <Plus size={19} />
          </button>
        )}
      </div>
    )
  }
  return (
    <>
      <Header {...{ open, count, fav }} />
      <main id="main">
        {children || (p ? <Detail item={p} {...{ like, add }} /> : <Campaign {...{ shop, quiz }} />)}
        {(!editorial || brand) && <Catalog current={p} {...{ brand, cat, filter, like, add }} />}
        {!p && !editorial && <Discovery quiz={quiz} />}
      </main>
      <WhatsApp floating product={p} />
      <Footer {...{ shop, quiz }} />
      <Drawer panel={panel} close={close} cart={cart}>
        {panel === 'menu' && (
          <div className="menu">
            <button onClick={() => open('categories')}>
              Boutique <ChevronRight />
            </button>
            <button onClick={() => open('brands')}>
              Marques <ChevronRight />
            </button>
            <button onClick={quiz}>
              Quiz beauté <ChevronRight />
            </button>
            <a href="/#journal" onClick={close}>
              Journal beauté
            </a>
            <a href="/livraison-maroc/">Livraison au Maroc</a>
            <a href="/a-propos/">À propos</a>
            <WhatsApp product={p} />
          </div>
        )}
        {panel === 'categories' && (
          <div className="menu">
            {categories.map((c, i) => (
              <button key={c} onClick={() => shop(c)}>
                {i ? c : 'Tous les soins'}
                <ArrowRight size={19} />
              </button>
            ))}
          </div>
        )}
        {panel === 'brands' &&
          brands.map((b) => (
            <section className="brandGroup" key={b.slug}>
              <a href={'/' + b.slug + '/'}>
                <h3>{b.label}</h3>
                <ArrowRight size={19} />
              </a>
              {P.filter((x) => x.brand === b.label).map(row)}
            </section>
          ))}
        {panel === 'quiz' && (
          <>
            <p>Quel geste vous ferait du bien aujourd’hui ?</p>
            <div className="menu">
              {[
                'Nettoyer mon visage',
                'Hydrater mon visage',
                'Prendre soin de mes pieds',
                'Entretenir mon sourire',
              ].map((t, i) => (
                <button key={t} aria-pressed={choice === i} onClick={() => choose(i)}>
                  {t}
                  {choice === i ? <Check size={18} /> : <ChevronRight size={18} />}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {match && (
                <>
                  <h3>Votre soin</h3>
                  {row(match)}
                  <p>{match.desc}</p>
                  <WhatsApp product={match} />
                </>
              )}
            </div>
          </>
        )}
        {panel === 'search' && (
          <>
            <input
              type="search"
              aria-label="Recherche"
              placeholder="Produit, marque, besoin…"
              value={q}
              onChange={(e) => query(e.target.value)}
            />
            <p role="status">
              {results.length
                ? results.length === 1
                  ? '1 soin trouvé'
                  : results.length + ' soins trouvés'
                : 'Aucun soin trouvé. Essayez « visage » ou « pieds ».'}
            </p>
            {q.trim() && (
              <button className="link" onClick={() => query('')}>
                Effacer la recherche
              </button>
            )}
            {results.map(row)}
          </>
        )}
        {panel === 'fav' &&
          (fav.length ? (
            fav.map((i) => (
              <div key={i}>
                {row(P[i])}
                <button className="link" onClick={() => favorite(fav.filter((j) => j !== i))}>
                  Retirer des favoris
                </button>
              </div>
            ))
          ) : (
            <>
              <p>Enregistrez vos soins préférés avec le cœur.</p>
              <button className="primary" onClick={() => shop()}>
                Voir les soins
              </button>
            </>
          ))}
        {['quiz', 'fav', 'search', 'brands'].includes(panel) && count > 0 && (
          <button className="primary" onClick={() => open('cart')}>
            {added && <Butterfly key={added.id} flight />}Voir mon panier ({count})
          </button>
        )}
        {panel === 'cart' && (
          <Basket {...{ cart, row, shop, offer, added }} apply={() => add(offer.items[0].i)} />
        )}
      </Drawer>
    </>
  )
}
