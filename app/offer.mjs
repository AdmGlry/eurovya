export function amounts(products,cart){
 const count=cart.reduce((a,b)=>a+b,0)
 const subtotal=products.reduce((s,x)=>s+x.price*cart[x.i],0)
 const shipping=count && subtotal<249?35:0
 return {count,subtotal,shipping,due:subtotal+shipping}
}
export function recommend(products,cart){
 const {count,subtotal,shipping,due}=amounts(products,cart)
 if(!count)return null
 const missing=products.filter(p=>!cart[p.i])
 const unlock=shipping && missing.filter(p=>subtotal+p.price>=249).sort((a,b)=>a.price-b.price)[0]
 const pair=missing.find(p=>p.cat==='Visage' && products.some(x=>x.cat===p.cat&&cart[x.i]))
 const product=unlock||pair
 if(!product)return null
 const items=[product]
 const next=cart.map((v,i)=>v+Number(items.some(x=>x.i===i)))
 const after=amounts(products,next)
 return {items,next,after,extra:after.due-due,free:shipping>after.shipping,
 title:unlock?'Profiter de la livraison offerte':'Autre soin visage'}
}
