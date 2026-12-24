# Refonte de l'interface — MIRROR SHINE · Shoeshine Stories

Maquettes HTML/CSS de **tous** les écrans du jeu, en **deux thèmes** : « clair » (parchemin,
encre sépia, carmin et or vieilli) et « sombre » (brun-noir et vert bouteille, texte clair,
mêmes accents). Rien n'est intégré dans le dépôt du jeu : ce dossier est une planche de
validation à regarder puis à reproduire.

Chaque écran existe en **1920 × 1080** et **1280 × 720**, dans les deux thèmes :
52 captures dans `captures/clair/` et `captures/sombre/`. Tout est en `rem` sur une scène
80 × 45 rem (`1 rem = 16 px` à 720p, `24 px` à 1080p) : la mise en page est identique aux deux tailles.

## Les écrans

| # | Écran | Thème clair | Thème sombre |
|---|-------|-------------|--------------|
| 01 | HUD de la rue | [1920](captures/clair/01-hud-rue-1920x1080.jpg) · [1280](captures/clair/01-hud-rue-1280x720.jpg) | [1920](captures/sombre/01-hud-rue-1920x1080.jpg) · [1280](captures/sombre/01-hud-rue-1280x720.jpg) |
| 02 | Améliorations | [1920](captures/clair/02-ameliorations-1920x1080.jpg) · [1280](captures/clair/02-ameliorations-1280x720.jpg) | [1920](captures/sombre/02-ameliorations-1920x1080.jpg) · [1280](captures/sombre/02-ameliorations-1280x720.jpg) |
| 03 | Paie de la semaine | [1920](captures/clair/03-paie-1920x1080.jpg) · [1280](captures/clair/03-paie-1280x720.jpg) | [1920](captures/sombre/03-paie-1920x1080.jpg) · [1280](captures/sombre/03-paie-1280x720.jpg) |
| 04 | Dialogue | [1920](captures/clair/04-dialogue-1920x1080.jpg) · [1280](captures/clair/04-dialogue-1280x720.jpg) | [1920](captures/sombre/04-dialogue-1920x1080.jpg) · [1280](captures/sombre/04-dialogue-1280x720.jpg) |
| 05 | Comptoir | [1920](captures/clair/05-comptoir-1920x1080.jpg) · [1280](captures/clair/05-comptoir-1280x720.jpg) | [1920](captures/sombre/05-comptoir-1920x1080.jpg) · [1280](captures/sombre/05-comptoir-1280x720.jpg) |
| 06 | Carnet & inventaire | [1920](captures/clair/06-carnet-1920x1080.jpg) · [1280](captures/clair/06-carnet-1280x720.jpg) | [1920](captures/sombre/06-carnet-1920x1080.jpg) · [1280](captures/sombre/06-carnet-1280x720.jpg) |
| 07 | Pause | [1920](captures/clair/07-pause-1920x1080.jpg) · [1280](captures/clair/07-pause-1280x720.jpg) | [1920](captures/sombre/07-pause-1920x1080.jpg) · [1280](captures/sombre/07-pause-1280x720.jpg) |
| 08 | Options | [1920](captures/clair/08-options-1920x1080.jpg) · [1280](captures/clair/08-options-1280x720.jpg) | [1920](captures/sombre/08-options-1920x1080.jpg) · [1280](captures/sombre/08-options-1280x720.jpg) |
| 09 | Fin de chapitre | [1920](captures/clair/09-fin-chapitre-1920x1080.jpg) · [1280](captures/clair/09-fin-chapitre-1280x720.jpg) | [1920](captures/sombre/09-fin-chapitre-1920x1080.jpg) · [1280](captures/sombre/09-fin-chapitre-1280x720.jpg) |
| 10 | Fin de l'histoire | [1920](captures/clair/10-fin-histoire-1920x1080.jpg) · [1280](captures/clair/10-fin-histoire-1280x720.jpg) | [1920](captures/sombre/10-fin-histoire-1920x1080.jpg) · [1280](captures/sombre/10-fin-histoire-1280x720.jpg) |
| 11 | Confirmation | [1920](captures/clair/11-confirmation-1920x1080.jpg) · [1280](captures/clair/11-confirmation-1280x720.jpg) | [1920](captures/sombre/11-confirmation-1920x1080.jpg) · [1280](captures/sombre/11-confirmation-1280x720.jpg) |
| 12 | Planche de composants | [1920](captures/clair/12-planche-composants-1920x1080.jpg) · [1280](captures/clair/12-planche-composants-1280x720.jpg) | [1920](captures/sombre/12-planche-composants-1920x1080.jpg) · [1280](captures/sombre/12-planche-composants-1280x720.jpg) |
| 13 | Variables de style | [1920](captures/clair/13-variables-style-1920x1080.jpg) · [1280](captures/clair/13-variables-style-1280x720.jpg) | [1920](captures/sombre/13-variables-style-1920x1080.jpg) · [1280](captures/sombre/13-variables-style-1280x720.jpg) |

La galerie `index.html` montre les deux thèmes côte à côte (ou l'un des deux seuls).
La planche 12 montre les composants des deux thèmes dans la même image ; la planche 13
liste chaque variable avec sa valeur claire et sa valeur sombre.

## Les deux thèmes

Tout passe par `source/css/tokens.css` : le thème clair est sur `:root`, le thème sombre
sur `[data-theme="sombre"]`, avec **les mêmes noms de variables**. Pour basculer :
`<html data-theme="clair">` ou `<html data-theme="sombre">` (ou l'attribut sur n'importe quel bloc).

| Rôle | Variable | Clair | Sombre |
|------|----------|-------|--------|
| Papier | `--parchemin` | `#F4EFE6` | `#1C1A15` |
| Panneau | `--surface` | `#FBF8F1` | `#252019` |
| Carte / zone | `--surface-3` | `#ECE3D1` | `#2E281F` |
| Texte | `--texte` | `#2B2118` | `#ECE2CE` |
| Texte doux | `--texte-2` | `#55432F` | `#CBBCA0` |
| Texte pâle | `--texte-3` | `#6A563E` | `#A6957B` |
| Carmin (action) | `--accent` | `#7A2021` | `#8E2C2B` |
| Carmin lisible | `--carmin-vif` | `#A8433D` | `#D07B72` |
| Or vieilli | `--or` | `#B5945B` | `#C3A066` |
| Vert sauge | `--vert` | `#3E5148` | `#7F9C8C` |

Le thème sombre n'est pas une inversion : les panneaux sont brun-noir, les fonds
photographiques sont assombris (et la gravure de la rue passe en nuit), le carmin devient
plus clair pour rester lisible en texte, les ors sont conservés tels quels. Contrastes
vérifiés : texte courant ≥ 10:1 sur panneau dans les deux thèmes, texte pâle et états
désactivés ≥ 4,6:1.

## Moins « généré », plus composé à la main

- **Effets retirés** (`source/css/finition.css`, chargée après les styles d'écran) : grain de
  papier, vignette, fleurons de coins, ombres portées, dégradés et reflets sur les boutons,
  textes en relief.
- **Surfaces plates** : un aplat par bouton, un filet d'or de 1 px autour des panneaux,
  un filet intérieur discret, rayons de 2 à 4 px, un simple liseré de 1 px comme seul relief.
- **États cohérents** sur les trois familles de boutons (carmin, bois, parchemin) : normal,
  survol (aplat plus clair), appui (aplat plus sombre + liseré enfoncé), désactivé (gris
  papier, texte pâle, sans transparence), focus (contour or de 2 px). Voir planche 12.
- **Ornements réservés** au sceau de cire (paie, fin de chapitre, fin de l'histoire), au
  médaillon de palier, au ruban de chapitre et au filet d'or des panneaux.
- **Typographie plus sobre** : Playfair Display 700 pour les titres, Cinzel 600 en petites
  capitales pour les cartels, EB Garamond pour le texte, Bodoni Moda pour les montants,
  Libre Baskerville pour les chapeaux. Le carmin reste l'action ; les cartels passent en
  encre pâle.
- **Textes réels du jeu** : les huit améliorations et leurs prix, les loyers, Léon et Rose,
  les chapitres, Mme Berthe, la Comtesse, M. Trotignon — pas de libellé de démonstration.

## Structure

```
ui-refonte/
├── captures/
│   ├── clair/             # 26 JPEG (13 écrans × 2 tailles)
│   └── sombre/            # 26 JPEG
├── source/
│   ├── ecrans/            # 13 pages HTML (data-theme sur <html>)
│   ├── css/               # tokens.css, ui.css, finition.css, planche.css
│   ├── decors/            # fleurons et filets SVG
│   ├── capture.mjs        # captures Playwright (2 thèmes × 2 tailles)
│   └── preparer.sh        # télécharge les polices OFL et copie les fonds 3D du dépôt
├── index.html             # galerie : clair et sombre côte à côte
└── README.md
```

Les polices et les fonds ne sont pas versionnés : `preparer.sh` les récupère
(polices depuis `github.com/google/fonts`, fonds depuis `mobilier/boutique_hero.png`
et `mobilier/grand_magasin_hero.png` de ce dépôt).

## Régénérer les captures

Automatique : le workflow `.github/workflows/ui-refonte-captures.yml` installe Chromium,
prépare les ressources, capture les treize écrans dans les deux thèmes et commite
`ui-refonte/captures/` (il se déclenche aussi à chaque modification de `ui-refonte/`).

En local :

```bash
cd ui-refonte/source
npm init -y && npm install playwright && npx playwright install chromium
bash preparer.sh
node capture.mjs          # tout ; ou : node capture.mjs 04,08
```

## Pistes d'intégration dans Godot

- Deux `Theme` dérivés du même jeu de tokens : un pour le clair, un pour le sombre ;
  basculer revient à échanger le thème et les textures de fond, sans toucher aux scènes.
- Panneaux : `StyleBoxFlat` (fond uni, bordure 1 px or, coins 3 px) plutôt que 9-patch
  illustré ; un seul trait intérieur si besoin.
- Boutons : trois `StyleBoxFlat` par famille (normal, survol, appui) + un style désactivé
  commun ; le focus est un contour or de 2 px.
- Jauges : `ProgressBar` à fond plat (piste `--surface-enfoncée`, remplissage sauge ou
  carmin) ; le cadran en pourcentage reste optionnel.
- Sceaux, médaillons et ruban : textures PNG/SVG exportées, réservés aux moments clés.
- La gravure de la rue (HUD, écran 01) donne le ton de nuit en thème sombre : assombrir
  le décor et passer les encres en clair, sans inverser les personnages.
- Les écrans 07 (pause) et 08 (options) restent des propositions de mise en page pour des
  menus encore absents du jeu.

## Crédits

Polices : Google Fonts, SIL Open Font License. Fonds : rendus 3D du dépôt
`mirror-shine-images` (`mobilier/`). Aucune modification du dépôt du jeu.
