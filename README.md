# Eurovya

Boutique Next.js de soins européens au Maroc. Les commandes restent désactivées.

Exécuter `npm ci`, puis `npm run dev` pour ouvrir http://localhost:3000.
`npm run build` produit out/ et vérifie le SEO, le lien WhatsApp et le panier. (Node.js 24)

## Déploiement
Le projet exporte le site statique dans out/. La vitrine ChatGPT est gérée séparément.

Le fichier vercel.json demande aux robots d’ignorer toutes les pages sur Vercel. Ce réglage ne limite pas l'accès.
Pour une future bascule seulement, supprimer l’en-tête X-Robots-Tag, définir NEXT_PUBLIC_STORE_ORIGIN avec l’URL HTTPS finale, reconstruire et vérifier les URL canoniques, robots.txt et sitemap.xml. Vérifier le domaine dans Search Console puis soumettre le sitemap. Conserver le site actuel tant que les redirections ne sont pas prêtes.
