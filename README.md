# Studio 27 — landing CPA + boutique (100 % statique)

Site vitrine pour le **guide PDF 2027** (monétisé via le smartlink CPA) et la future
**boutique Payhip**. Sans serveur, sans build, sans base de données.
3 pages HTML + 1 fichier de config.

```
store-site/
├── index.html          ← LANDING (page d'accueil) : guide 2027 + boutons CPA
├── boutique.html       ← boutique (cartes produits), partenaires, réseaux, FAQ
├── links.html          ← page "tous mes liens" (bio TikTok / Instagram)
├── assets/
│   ├── config.js       ← LE seul fichier à modifier (liens, produits, réseaux)
│   ├── style.css       ← design (papier blanc, sauge, terracotta)
│   ├── app.js          ← rendu des produits / réseaux / FAQ, menu mobile, animations
│   ├── og-cover.jpg    ← image de partage 1200×630 (régénérable via make_og.py)
│   └── favicon.svg
├── make_og.py          ← régénère uniquement l'image og-cover.jpg
└── preview/            ← captures d'écran du site
```

## URLs une fois déployé sur GitHub Pages

- Accueil / landing : `https://marouaneissmaili8-jpg.github.io/studio27/`
- Boutique : `https://marouaneissmaili8-jpg.github.io/studio27/boutique.html`
- Bio (TikTok/Instagram) : `https://marouaneissmaili8-jpg.github.io/studio27/links.html`

## 1. Configurer (2 minutes)

Ouvre `assets/config.js` :

| Champ | Valeur actuelle / ce que tu mets |
|---|---|
| `guideUrl` | **`https://smartlink.sh/l/2Uzf6O`** (ton lien CPA — déjà en place) |
| `storeUrl` | `https://payhip.com/TONCOMPTE` plus tard (pour l'instant : bouton « Bientôt disponible ») |
| `products[]` | tes vrais produits : `title`, `subtitle`, `price`, `comparePrice`, `tag`, `accent` et `url` = `https://payhip.com/b/XXXX` |
| `deals[]` | (optionnel) offres partenaires / CPA. Laisse `[]` pour masquer la section |
| `socials[]` | TikTok, Facebook, Instagram, YouTube — mets l'`url` pour les afficher |
| `brand`, `tagline`, `email` | ton nom, ta phrase, ton email |

> Tant qu'un lien est un placeholder (`payhip.com`, `linkvertise.com`, `exemple.com`…),
> le site affiche « Bientôt disponible 🙌 » au clic ou masque l'élément.
> Le bouton du guide ouvre le lien CPA dans un nouvel onglet (`target="_blank"`).

## 2. Tester en local

```bash
cd store-site
python3 -m http.server 8000
# http://localhost:8000
```

## 3. Mettre à jour le site en ligne

Le site est publié depuis le dépôt GitHub **`marouaneissmaili8-jpg/studio27`** (branche `main`,
GitHub Pages à la racine). Après une modif locale :

```bash
cd store-site
# copie les fichiers dans le clone du dépôt studio27, puis :
git add -A && git commit -m "update site" && git push
```

GitHub Pages republie automatiquement en ~1 minute.

## 4. Le tunnel à utiliser depuis TikTok / Facebook

```
Vidéo TikTok / Facebook (ex: guide_2027_9x16.mp4)
        │  « le lien est dans la bio / la description »
        ▼
index.html  (landing : « Débloquer le guide PDF »)
        │
        ▼
https://smartlink.sh/l/2Uzf6O   (smartlink CPA — ouvre la page partenaire)
```

- **Bio TikTok / Instagram** : mets `https://marouaneissmaili8-jpg.github.io/studio27/links.html`
  (ou directement l'URL de la landing).
- **Description Facebook** : mets l'URL de la landing (ou en premier commentaire).
- Le bouton dans la vidéo peut afficher ton lien : `python3 make_video.py --link "..."`.
- Pour changer le lien CPA plus tard : une ligne dans `assets/config.js` (`guideUrl`).

## 5. Payhip — à savoir

- Compte gratuit, ajoute ton RIB/IBAN dans les paramètres pour recevoir les ventes.
- Payhip prélève une commission sur le plan gratuit (vérifie le pourcentage actuel) et gère la TVA, le paiement par carte/PayPal et la livraison automatique des fichiers.
- Les boutons produits deviendront « Voir sur Payhip » dès que tu auras mis les vraies URLs `https://payhip.com/b/XXXX` dans `config.js` ; en attendant ils affichent « Bientôt disponible ».
- Le PDF du guide doit être téléversé dans Payhip si tu le vends, ou hébergé séparément si tu le donnes gratuitement.

## 6. Bon à savoir / transparence

- Les mentions « liens partenaires » sont déjà écrites dans le pied de page et la FAQ.
  Garde-les si tu utilises des liens affiliés / CPA.
- Reste sur un discours honnête (« guide pratique », pas de promesses de gains) :
  c'est ce qui protège tes comptes TikTok/Facebook et rassure les visiteurs.
- Aucun cookie ni tracking n'est installé par ce site. Si tu ajoutes Pixel Facebook / TikTok, ajoute une mention cookies.

## 7. Offre Gaming — Roblox Script Hub [NO KEY]

Landing unique à partager dans les groupes / Discord / bio :
`https://marouaneissmaili8-jpg.github.io/studio27/games/`

| Offre | Lien Linkvertise | Cible Lua |
|---|---|---|
| Ultimate Multi-Game Hub | `https://link-hub.net/11241753/V18PO6TTdOzM` | `https://files.catbox.moe/g790iu.lua` |
| Steal An Egg | `https://link-target.net/11241753/1bXFeFyl3cIQ` | `https://files.catbox.moe/0ka3n9.lua` |
| Blox Fruits | `https://direct-link.net/11241753/HKNzay0HjHOI` | `https://files.catbox.moe/izih6n.lua` |
| RIVALS | `https://link-target.net/11241753/jApshX1Cq7fo` | `https://files.catbox.moe/o648c8.lua` |
| Throw Food For Animals | `https://link-hub.net/11241753/uCejMTLqMNAx` | `https://files.catbox.moe/g7wnzb.lua` |

Tous les posts sont catégorie `GAMES`, Visibility ON, actifs. Landings secondaires :
`/roblox-hub/` (hub complet) et `/blox-fruits-hub/` (Blox Fruits dédié).
