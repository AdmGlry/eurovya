import { amounts } from './offer.mjs'
const phone = '212712340111'
export function contactLink(products, cart, product) {
  const hello = 'Bonjour Eurovya !'
  let msg = hello + ' Pouvez-vous m’aider à choisir mes soins ?'
  if (product)
    msg =
      hello +
      ' Je souhaite en savoir plus sur ' +
      product.brand +
      ' – ' +
      product.name +
      ' (' +
      product.price +
      ' DH). Pouvez-vous me confirmer sa disponibilité et son prix ?'
  if (cart?.some((q) => q > 0)) {
    const { shipping, due } = amounts(products, cart)
    const lines = products.filter((p) => cart[p.i] > 0).map((p) => cart[p.i] + ' × ' + p.brand + ' ' + p.name)
    msg = [
      hello + ' J’aimerais un conseil sur ce panier :',
      ...lines,
      'Livraison : ' + (shipping ? shipping + ' DH' : 'offerte'),
      'Total indicatif : ' + due + ' DH',
      'Pouvez-vous me confirmer la disponibilité ?',
    ].join('\n')
  }
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg)
}
