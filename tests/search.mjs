import { products } from '../app/data.js'
import { findProducts } from '../app/search.mjs'
import assert from 'node:assert/strict'

for (const [query, indices] of [
  ['WEISS', [2]],
  ['Brillant Weiß', [2]],
  ['visage Deliplus', [0, 3]],
  ['urée   pieds', [1]],
  ['Uree 10%', [1]],
  ['deliplus allemagne', []],
  [' ', [0, 1, 2, 3]],
  ['???', []],
]) {
  assert.deepEqual(
    findProducts(products, query).map((p) => p.i),
    indices,
    query,
  )
}
console.log('Recherche OK')
