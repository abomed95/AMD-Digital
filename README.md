# AMD Digital — site web

Site vitrine d’AMD Digital ([amd-digital.tech](https://amd-digital.tech)), bilingue anglais (par défaut) / français.

Site **statique**, généré par un petit script Node **sans aucune dépendance** : pas de framework, pas de `node_modules`, pas de traceur tiers. Chaque page est pré-rendue en HTML (bon pour le SEO et la performance), puis le JavaScript n’ajoute que des améliorations (menu mobile, filtre, validation du formulaire).

## Structure

```
src/
  data.mjs            Données neutres : routes EN/FR, contacts vérifiés, projets, technologies
  content/en.mjs      Tous les textes anglais
  content/fr.mjs      Tous les textes français (même structure)
  render.mjs          Gabarits : layout, en-tête, pied de page, composants, pages
  icons.mjs           Icônes SVG + illustration du hero + visuels des projets
public/               Copié tel quel : CSS, JS, polices auto-hébergées, logos, manifest
scripts/build.mjs     Génère dist/ (pages, sitemap.xml avec hreflang, robots.txt)
scripts/check.mjs     Contrôles : liens, ancres, un seul <h1>, titres/descriptions uniques, JSON-LD, hreflang, CSP
netlify.toml          Build, en-têtes de sécurité (CSP…), cache, 404 FR
AMD Digital/          Sources de la charte graphique (non publiées)
```

## Commandes

```bash
npm run build    # génère dist/
npm run check    # vérifie dist/
npm test         # build + check
npm run serve    # build puis sert dist/ sur http://localhost:8080
```

Node ≥ 18 suffit (aucune installation de paquets).

## Modifier le contenu

- **Un texte** : `src/content/en.mjs` et `src/content/fr.mjs` (toujours les deux).
- **Un projet** : faits techniques dans `PROJECTS` (`src/data.mjs`), textes dans `projects` des deux fichiers de contenu. Statuts possibles : `client`, `prototype`, `development`, `concept`.
- **Une technologie** : `TECH` dans `src/data.mjs` — n’ajouter que ce qui est réellement utilisé.
- **Un article** : clé dans `ARTICLE_KEYS`, slugs dans `ARTICLE_SLUGS`, date dans `ARTICLE_DATE`, puis le texte dans `articles` des deux langues.
- **Une page** : routes dans `ROUTES`, rendu dans `render.mjs` (`allPages`).

Puis `npm test` : le contrôle échoue s’il reste un lien cassé ou une métadonnée dupliquée.

## Formulaire de contact (Netlify Forms)

Le formulaire est traité par **Netlify Forms** : aucune clé ni secret dans le code.

À faire une fois dans l’interface Netlify :

1. *Site configuration → Forms* : activer la **détection des formulaires** (désactivée par défaut sur les sites récents), puis redéployer.
2. *Forms → Form notifications* : ajouter une notification **e-mail** vers l’adresse qui doit recevoir les demandes.
3. Vérifier qu’un envoi de test apparaît bien dans *Forms → contact*.

Anti-spam : champ piège (honeypot) + filtre Akismet intégré à Netlify. Validation côté navigateur (champs requis, e-mail, téléphone, longueur du message, consentement).

## Déploiement

Le site est hébergé sur Netlify. `netlify.toml` définit la commande de build (`node scripts/build.mjs && node scripts/check.mjs`) et le dossier publié (`dist`). Un build qui échoue aux contrôles n’est pas publié.

Le déploiement se fait par fusion sur la branche de production configurée dans Netlify — aucune modification DNS n’est nécessaire.
