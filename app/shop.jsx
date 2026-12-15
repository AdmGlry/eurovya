'use client'

import Muse from './Muse'
import {useEffect,useState,useRef} from 'react'
import {Truck,Search,Heart,ShoppingBag,Menu,X,ChevronDown,Plus,Minus,Sparkles} from 'lucide-react'
import {contactLink} from './contact.mjs'
import {amounts,recommend} from './offer.mjs'
import {products as P} from './data'
const cats=['Tout','Visage','Pieds','Sourire']
const titles={menu:'Menu',brands:'Les marques',cart:'Mon panier',search:'Recherche',fav:'Mes favoris',quiz:'Mon conseil beauté'}
function Brand({animate=false}){return <a className="logo" href="/" aria-label="Eurovya – Accueil">{animate?<img className="papillon" src="/papillon.svg" alt="" width="44" height="40"/>:<Muse/>}<img src="/wordmark.svg" alt="Eurovya" width="192" height="32"/></a>}
function WhatsApp({product,cart,floating=false}){
 const label=floating?'WhatsApp':cart||product?'Vérifier la disponibilité sur WhatsApp':'Un conseil sur WhatsApp ?'
 return <a className={floating?'wa waFloat':cart||product?'wa contactAction':'wa waInline'} aria-label={floating?'Contacter Eurovya sur WhatsApp':label} href={contactLink(P,cart,product)} target="_blank" rel="noopener noreferrer">
 <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path fill="none" stroke="currentColor" d="M4.2 17.1a9.5 9.5 0 1 1 3.2 3.1L2 21.8z"/><path fill="currentColor" d="M7.1 7.3q.7-.9 1.7-.7c.5 0 .6.2.8.6l1 2.2q.2.5-.8 1.5c-.2.2-.2.4 0 .7q1.2 2 3.6 3.1c.3.1.5 0 .7-.2l1-1.2q.2-.4.8-.2l2.2 1.1c.4.2.3 1.1-.1 1.8-1 1.6-2.9 1.6-5.3.4-2.8-1.3-5.2-4.1-5.9-6.1q-.6-1.8.3-3z"/></svg>
 <span>{label}</span></a>
}
export default function Shop({initial}){
const [panel,show]=useState(''),[cart,set]=useState([0,0,0,0]),[fav,favorite]=useState([]),[cat,filter]=useState('Tout'),[q,query]=useState(''),[choice,choose]=useState(null),[ready,start]=useState(false)
const modal=useRef(null),p=P[initial]
useEffect(()=>{try{let data=JSON.parse(localStorage.eurovya);set(P.map(({i})=>Number.isSafeInteger(data.cart?.[i]) && data.cart[i]>0 ? data.cart[i] : 0))
 if(Array.isArray(data.fav))favorite(P.map(x=>x.i).filter(i=>data.fav.includes(i)))}catch{}start(true)},[])
useEffect(()=>{if(ready)try{localStorage.eurovya=JSON.stringify({cart,fav})}catch{}},[cart,fav,ready])
useEffect(()=>{let d=modal.current;if(panel){d.showModal();d.scrollTop=0}else d.close();document.body.style.overflow=panel?'hidden':''},[panel])
const {count:n,subtotal:total,shipping:fee}=amounts(P,cart)
const offer=recommend(P,cart)
function change(i,v){set(c=>c.map((a,j)=>i===j?Math.max(0,a+v):a))}
function close(){show('')}
function shop(c='Tout'){filter(c);show('');setTimeout(()=>document.getElementById('selection').scrollIntoView(),10)}
function like(i){return <button className="like" aria-label={'Favori '+P[i].name} aria-pressed={fav.includes(i)} onClick={()=>favorite(fav.includes(i)?fav.filter(j=>j!==i):[...fav,i])}><Heart size={20} fill={fav.includes(i)?'#b35f76':'none'}/></button>}
function qty(i){return <div className="qty"><button aria-label="Retirer une unité" onClick={()=>change(i,-1)}><Minus size={16}/></button>{cart[i]}<button aria-label="Ajouter une unité" onClick={()=>change(i,1)}><Plus size={16}/></button></div>}
function row(x){return <div className="row" key={x.i}><a href={'/produits/'+x.slug+'/'}><img src={'/'+x.i+'.webp'} alt=""/><span><small>{x.brand}</small>{x.name}<b>{x.price} DH</b></span></a>{cart[x.i]?qty(x.i):<button className="circle" aria-label={'Ajouter '+x.name} onClick={()=>change(x.i,1)}><Plus size={20}/></button>}</div>}
const match=choice===null?null:P[[0,3,1,2][choice]]
const navigation=<><button onClick={()=>shop()}>Les soins</button><button onClick={()=>show('brands')}>Marques <ChevronDown size={16}/></button><button onClick={()=>{choose(null);show('quiz')}}>Quiz beauté</button></>
const go=<button className="btn" onClick={()=>show('cart')}>Voir mon panier ({n})</button>
return <>
<div className="promo"><Truck size={17}/> Maroc · Livraison offerte dès 249 DH</div>
<header><nav>{navigation}</nav><button className="mobile" aria-label="Menu" onClick={()=>show('menu')}><Menu/></button><Brand animate/><div className="icons"><button aria-label="Rechercher" onClick={()=>show('search')}><Search/></button><button aria-label="Favoris" onClick={()=>show('fav')}><Heart fill={fav.length?'#e7b6c0':'none'}/></button><button className="relative" aria-label="Panier" onClick={()=>show('cart')}><ShoppingBag/>{n>0&&<sup>{n}</sup>}</button></div></header>
<main>
{p?<section className="detail"><div className="relative"><img className="product" src={'/'+initial+'.webp'} alt={p.brand+' '+p.name}/>{like(initial)}</div><div><a className="underline" href="/#selection">Boutique</a> / {p.cat}<small>{p.brand} · Import {p.origin}</small><h1>{p.name}</h1><p>{p.tag} · <b>{p.price} DH</b></p><p>{p.desc}</p><p className="notice">Avant-première · Prix indicatif et visuel illustratif. Les commandes ne sont pas encore ouvertes.</p><WhatsApp product={p}/><button className="btn secondary" onClick={()=>{change(initial,1);show('cart')}}>Ajouter au panier · {p.price} DH</button><details><summary>Pourquoi ce soin ?</summary>{['Un gel facile à associer à la crème Hidratante.','Une formule à l’urée pour cibler les zones sèches des pieds.','Un geste simple à intégrer à la routine sourire.','Une crème à appliquer après le nettoyage du visage.'][initial]}</details><details><summary>Comment se passe la livraison ?</summary>Paiement prévu à réception au Maroc. Frais de 35 DH, offerts dès 249 DH.</details></div></section>:<section className="campaign" aria-label="La sélection Eurovya">
<div className="photograph"><img fetchPriority="high" src="/soins.webp" width="1983" height="793" alt="Crème hydratante, gel nettoyant et crème pour les pieds Deliplus"/>
{[[3,56.5,72],[0,71.8,46],[1,85.5,60]].map(([i,x,y])=><a key={i} className="pin" aria-label={'Voir la fiche '+P[i].name} style={{'--x':x+'%','--y':y+'%','--mobile':(100-(100-x)*1.75)+'%'}} href={'/produits/'+P[i].slug+'/'}><Plus size={19}/><span>{P[i].name} · {P[i].price} DH</span></a>)}</div>
<div className="story"><div className="previewLabel">Avant-première · Dès {Math.min(...P.map(x=>x.price))} DH à l’unité</div><h1>Les pépites d’Europe,<br/><em>au Maroc.</em></h1>
<p>Choisissez vos soins Deliplus et Dontodent et demandez leur disponibilité sur WhatsApp.</p>
<div className="ctas"><button className="btn" onClick={()=>shop()}>Découvrir les soins</button><button className="textlink" onClick={()=>{choose(null);show('quiz')}}>Quel soin choisir ?</button></div></div></section>}
<section id="selection"><div className="sectiontop"><h2>Notre <em>sélection</em></h2><div className="filters">{cats.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>filter(c)}>{c}</button>)}</div></div>
<p className="availability">Prix indicatifs à l’unité. Préparez votre panier avant l’ouverture des commandes.</p><div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">{P.filter(x=>cat==='Tout'||x.cat===cat).map(x=><article key={x.i}>{like(x.i)}<a href={'/produits/'+x.slug+'/'}><img src={'/'+x.i+'.webp'} alt={x.name} width="627" height="627"/><small>{x.brand} / {x.origin}</small><h3>{x.name}</h3></a><div className="cardPrice"><b>{x.price} DH</b><button aria-label={'Ajouter '+x.name} className="addCare" onClick={()=>{change(x.i,1);show('cart')}}><Plus size={16}/> Ajouter</button></div></article>)}</div></section>
<section className="answers"><div className="intro"><img src="/muse.svg" alt="" width="100" height="100"/><h2>Un <em>conseil ?</em></h2><p>Une question sur un soin ou sa disponibilité ? Écrivez-nous sur WhatsApp.</p></div><div>
<details><summary>Comment choisir mon soin ?</summary>Indiquez le geste que vous cherchez dans le quiz. Vous pourrez ensuite consulter chaque fiche et ajouter les produits à l’unité.<button className="textlink" onClick={()=>{choose(null);show('quiz')}}>Faire le quiz</button></details>
<details><summary>Comment sera expédiée ma commande ?</summary>Nous préparons les expéditions dans le carton rose Eurovya. La livraison au Maroc est prévue à 35 DH, offerte dès 249 DH de produits. Le paiement se fera à réception.</details>
<details><summary>Quand pourrai-je commander ?</summary>La boutique est en avant-première. Les tarifs et visuels sont indicatifs. Contactez-nous pour connaître la date de disponibilité d’un produit.</details>
<WhatsApp/></div></section>
</main><WhatsApp floating product={p}/><footer><Brand/><p>Avant-première Eurovya. Visuels et prix indicatifs.</p><button onClick={()=>{choose(null);show('quiz')}}>Trouver mon soin <Sparkles size={18}/></button></footer>
<dialog aria-label={titles[panel]} ref={modal} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===modal.current&&e.clientX<modal.current.getBoundingClientRect().left)close()}}>
<div className="head"><h2>{titles[panel]||p?.brand}</h2><button aria-label="Fermer" onClick={close}><X/></button></div>
{panel==='brands'&&<>{['Deliplus','Dontodent'].map(b=><div key={b}><h3>{b}</h3>{P.filter(x=>x.brand===b).map(row)}</div>)}{n>0&&go}</>}
{panel==='menu'&&<div className="menu">{navigation}<WhatsApp product={p}/>{cats.slice(1).map(c=><button key={c} onClick={()=>shop(c)}>{c}</button>)}</div>}
{panel==='quiz'&&<><p>Quel soin recherchez-vous en priorité ?</p><div className="menu">{['Nettoyer mon visage','Hydrater mon visage','Prendre soin de mes pieds','Entretenir mon sourire'].map((t,i)=><button key={t} aria-pressed={choice===i} onClick={()=>choose(i)}>{t}</button>)}</div>{match&&<div aria-live="polite"><h3>Votre soin</h3>{row(match)}<p>{match.desc}</p><WhatsApp product={match}/></div>}</>}
{panel==='search'&&<><input aria-label="Recherche" autoFocus placeholder="Produit, marque, besoin…" value={q} onChange={e=>query(e.target.value)}/>{(()=>{let clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');let results=P.filter(x=>clean(Object.values(x).join(' ')).includes(clean(q.trim())));return results.length?results.map(row):<p>Aucun soin trouvé. Essayez « visage ».</p>})()}</>}
{panel==='fav'&&(fav.length?fav.map(i=><div key={i}>{row(P[i])}<button className="underline" onClick={()=>favorite(fav.filter(j=>j!==i))}>Retirer des favoris</button></div>):<><p>Enregistrez vos soins préférés avec le cœur.</p><button className="btn" onClick={()=>shop()}>Voir les soins</button></>)}
{['quiz','fav','search'].includes(panel)&&n>0&&go}
{panel==='cart'&&n>0&&<><div className="progress"><Truck/>{total<249?'Encore '+(249-total)+' DH pour la livraison offerte':'Livraison offerte !'}<progress value={total} max="249"/></div>{P.filter(x=>cart[x.i]).map(row)}</>}
{panel==='cart'&&(!n?<><p>Votre panier est vide.</p><button className="btn" onClick={()=>shop()}>Découvrir les soins</button></>:<><p>Sous-total · {total} DH</p><p>Livraison · {fee?fee+' DH':'Offerte'}</p><b>Total indicatif · {total+fee} DH</b><p>Les commandes ne sont pas encore ouvertes. Vérifiez les disponibilités avec notre équipe.</p>{offer&&<aside className="offer"><h3>{offer.title}</h3>
{offer.items.map(x=><a key={x.i} href={'/produits/'+x.slug+'/'}><img alt="" src={'/'+x.i+'.webp'}/>{x.name} · {x.price} DH</a>)}
{offer.free&&<p>Les 35 DH de livraison sont déduits du nouveau total.</p>}

<p>Nouveau total livré · <b>{offer.after.due} DH</b></p>
<button onClick={()=>set(offer.next)}>Ajouter pour {offer.extra} DH de plus</button></aside>}<div className="cartContact"><WhatsApp cart={cart}/><small>Message prérempli avec vos soins et quantités</small></div></>)}

</dialog></>}
