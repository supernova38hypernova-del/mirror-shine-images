# Refonte de l'interface — MIRROR SHINE · Shoeshine Stories

Maquettes HTML/CSS de **tous** les écrans du jeu, dans la direction artistique
« Campagne éditoriale 1880 ». Rien n'a été intégré dans le dépôt du jeu : ce dossier
est une planche de validation, à regarder puis à reproduire.

Les captures sont produites à partir des sources de `source/`, à deux tailles :
**1280 × 720** et **1920 × 1080**. La mise en page est identique : tout est en `rem`,
avec `1 rem = 16 px` à 720p et `1 rem = 24 px` à 1080p (`html { font-size: calc(100vw / 80) }`).

## Les écrans

| # | Écran | 1280 × 720 | 1920 × 1080 |
|---|-------|-----------|-------------|
| 01 | HUD de la rue | [jpg](captures/01-hud-rue-1280x720.jpg) | [jpg](captures/01-hud-rue-1920x1080.jpg) |
| 02 | Panneau des améliorations | [jpg](captures/02-ameliorations-1280x720.jpg) | [jpg](captures/02-ameliorations-1920x1080.jpg) |
| 03 | Paie de la semaine | [jpg](captures/03-paie-1280x720.jpg) | [jpg](captures/03-paie-1920x1080.jpg) |
| 04 | Carte de dialogue (1–4) | [jpg](captures/04-dialogue-1280x720.jpg) | [jpg](captures/04-dialogue-1920x1080.jpg) |
| 05 | Comptoir / meubles | [jpg](captures/05-comptoir-1280x720.jpg) | [jpg](captures/05-comptoir-1920x1080.jpg) |
| 06 | Carnet & inventaire | [jpg](captures/06-carnet-1280x720.jpg) | [jpg](captures/06-carnet-1920x1080.jpg) |
| 07 | Menu pause | [jpg](captures/07-pause-1280x720.jpg) | [jpg](captures/07-pause-1920x1080.jpg) |
| 08 | Options (qualité, son, plein écran) | [jpg](captures/08-options-1280x720.jpg) | [jpg](captures/08-options-1920x1080.jpg) |
| 09 | Fin de chapitre | [jpg](captures/09-fin-chapitre-1280x720.jpg) | [jpg](captures/09-fin-chapitre-1920x1080.jpg) |
| 10 | Fin de l'histoire | [jpg](captures/10-fin-histoire-1280x720.jpg) | [jpg](captures/10-fin-histoire-1920x1080.jpg) |
| 11 | Fenêtre de confirmation | [jpg](captures/11-confirmation-1280x720.jpg) | [jpg](captures/11-confirmation-1920x1080.jpg) |
| 12 | Planche de composants | [jpg](captures/12-planche-composants-1280x720.jpg) | [jpg](captures/12-planche-composants-1920x1080.jpg) |
| 13 | Variables de style | [jpg](captures/13-variables-style-1280x720.jpg) | [jpg](captures/13-variables-style-1920x1080.jpg) |

La galerie `index.html` affiche les treize écrans d'un coup (à ouvrir en local ou via GitHub Pages).

## Direction artistique

**Palette** (`source/css/tokens.css`) : parchemin `#F4EFE6`, kraft `#E6DEC8`, encre sépia
`#2B2118`, rouge carmin `#7A2021` (actions), or vieilli `#B5945B` (filets et ornements),
bois laqué `#4A2F1B` / `#2E1B0F`, bordeaux verni `#5A1618`, vert sauge `#3E5148`,
bleu de Prusse `#1C2430` (pistes de jauges).

**Polices** : Playfair Display (titres, chiffres d'apparat), Bodoni Moda (prix, compteurs),
Cinzel (cartels, boutons, petites capitales espacées), EB Garamond (texte, dialogues),
Libre Baskerville (chapeaux, étiquettes). Toutes sous licence SIL OFL.

**Principes** : double filet d'or sur les panneaux et les boutons principaux, coins à
fleurons, lettrines carmin, sceaux de cire (payé, chapitre, fin), rubans à queue d'aronde,
jauges à cadran laiton, grain de papier à 8,5 % en `multiply`, aucune icône vectorielle
générique. Le carmin est réservé à l'action principale ; l'or ne porte jamais de texte long.

## Structure

```
ui-refonte/
├── captures/              # 26 JPEG (13 écrans × 2 tailles), générés
├── source/
│   ├── ecrans/            # 13 pages HTML autonomes
│   ├── css/               # tokens.css, ui.css, planche.css
│   ├── decors/            # fleurons et filets SVG
│   ├── capture.mjs        # captures Playwright (1280×720 et 1920×1080)
│   └── preparer.sh        # télécharge les polices OFL et copie les fonds 3D du dépôt
├── index.html             # galerie des treize écrans
└── README.md
```

Les polices et les fonds ne sont pas versionnés : `preparer.sh` les récupère
(polices depuis `github.com/google/fonts`, fonds depuis `mobilier/boutique_hero.png`
et `mobilier/grand_magasin_hero.png` de ce dépôt).

## Régénérer les captures

Automatique : le workflow `.github/workflows/ui-refonte-captures.yml` se déclenche à
chaque modification de `ui-refonte/`, installe Chromium, prépare les ressources,
capture les treize écrans et commite `ui-refonte/captures/`.

En local :

```bash
cd ui-refonte/source
npm init -y && npm install playwright && npx playwright install chromium
bash preparer.sh
node capture.mjs          # tout ; ou : node capture.mjs 04,08
```

## Pistes d'intégration dans Godot

- Reprendre `tokens.css` comme source unique : un `Theme` avec les couleurs, les polices
  et les tailles ; les panneaux en `StyleBoxTexture` (9-patch) avec le double filet.
- Boutons : fond dégradé + filet intérieur + ombre portée de 2 px ; états survol/appui
  déjà dessinés dans la planche 12.
- Jauges : `TextureProgressBar` pour la piste et le remplissage, cadran laiton en texture ;
  les valeurs restent en Bodoni tabulaire.
- Sceaux, rubans et fleurons : textures PNG/SVG exportées, pas d'icônes de police.
- Le menu pause et les options n'existent pas encore dans le jeu : les maquettes 07 et 08
  proposent leur mise en page (qualité Bas/Moyen/Haut, volumes musique et sons, plein écran).
- Les textes sont des exemples réalistes (prix, loyers, employés, chapitres) ; les écrans
  restent lisibles si les montants changent.

## Crédits

Polices : Google Fonts, SIL Open Font License. Fonds : rendus 3D du dépôt
`mirror-shine-images` (`mobilier/`). Aucune modification du dépôt du jeu.
