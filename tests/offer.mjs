import {products as P} from '../app/data.js'
import {amounts,recommend} from '../app/offer.mjs'
import assert from 'node:assert/strict'
for(let index=0;index<256;index++){
 const c=P.map((_,i)=>Math.floor(index/4**i)%4)
 const {count,shipping,due,subtotal}=amounts(P,c)
 assert.equal(shipping,subtotal>0&&subtotal<249?35:0)
 const r=recommend(P,c)
 if(!r)continue
 assert(r.items.every(x=>!c[x.i]))
 assert.equal(r.after.due,due+r.extra)
 assert.equal(r.extra,r.items.reduce((s,x)=>s+x.price,0)-(r.free?35:0))
 assert(r.extra>0)
 assert.equal(r.items.length,1)
}
assert.equal(recommend(P,[1,1,1,0]).extra,24)
assert.equal(recommend(P,[1,0,0,0]).items[0].i,3)
assert.equal(recommend(P,[0,0,1,0]),null)
assert.equal(recommend(P,[1,0,0,1]),null)
console.log('256 carts OK')
