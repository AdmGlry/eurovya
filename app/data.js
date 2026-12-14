export const products=[
['Gel nettoyant visage','Visage',79,'Gel Limpiador','Une texture gel pour nettoyer le visage au quotidien. À intégrer en première étape de votre routine.','deliplus-gel-limpiador'],
['Crème pieds Pure Urea','Pieds',69,'Urée 10 %','Une crème pour les pieds secs. À appliquer après la douche, en insistant sur les talons.','deliplus-creme-pieds-pure-urea-10'],
['Dentifrice Brillant Weiß','Sourire',49,'Brillant Weiß','Un dentifrice pour votre brossage quotidien, à glisser aussi dans votre trousse de voyage.','dontodent-brillant-weiss'],
['Crème hydratante','Visage',59,'Hidratante','Un soin crémeux pour le visage, à appliquer après le nettoyage.','deliplus-hidratante']
].map(([name,cat,price,tag,desc,slug],i)=>({name,cat,price,tag,desc,slug,i,brand:i===2?'Dontodent':'Deliplus',origin:i===2?'Allemagne':'Espagne'}))
