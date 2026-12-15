import assert from 'node:assert/strict'
import {products as P} from '../app/data.js'
import {contactLink} from '../app/contact.mjs'
function check(...args){
 const link=new URL(contactLink(P,...args))
 assert.equal(link.origin+link.pathname,'https://wa.me/212712340111')
 return link.searchParams.get('text')
}
assert.match(check(),/choisir/)
for(const p of P){
 const message=check(null,p)
 assert(message.includes(p.name))
 assert.match(message,/disponibilité et son prix/)
}
assert.match(check([0,0,1,0]),/35 DH.*\nTotal indicatif : 84 DH/)
assert.match(check([1,1,1,1]),/offerte.*\nTotal indicatif : 256 DH/)
console.log('WhatsApp OK')
