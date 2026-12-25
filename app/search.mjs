const clean = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss')
export function findProducts(products, q) {
  const terms = clean(q)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
  if (!terms.length) return q.trim() ? [] : products
  return products.filter(({ name, brand, cat, tag, origin, desc, price }) => {
    const text = clean([name, brand, cat, tag, origin, desc, price].join(' '))
    return terms.every((term) => text.includes(term))
  })
}
