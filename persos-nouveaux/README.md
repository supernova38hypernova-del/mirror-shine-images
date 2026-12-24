# persos-nouveaux — 10 nouveaux personnages 1880 (proposition à valider)

Série de **10 personnages 3D faits main** pour MIRROR SHINE — Shoeshine Stories : Paris 1880, échelle réelle (mètres, pieds au sol z = 0).
**Aucun modèle n'est intégré au jeu** : ce dossier ne contient que des images de contrôle (planches + vues). Rien n'a été touché dans `mirror-shine-game` ni dans `mirror-shine-models`.

## Les personnages

| # | Personnage | Rôle | Âge | Taille | Groupe | Planche |
|---|------------|------|-----|--------|--------|---------|
| 1 | Auguste Vasseur | Le banquier (redingote noire, haut-de-forme, canne) | 54 ans | 1,80 m | hommes | [planche](planches/planche_banquier.png) |
| 2 | M. Delacour | Le commerçant (redingote bleu canard, gilet moutarde, melon) | 58 ans | 1,74 m | hommes | [planche](planches/planche_commercant.png) |
| 3 | Émile Fauré | Le jeune élégant (jaquette bleu nuit, gilet bordeaux, canotier, monocle) | 26 ans | 1,79 m | hommes | [planche](planches/planche_elegant.png) |
| 4 | Gustave Mercier | L'artisan cordonnier (manches retroussées, tablier de cuir, casquette) | 38 ans | 1,72 m | hommes | [planche](planches/planche_artisan.png) |
| 5 | Séraphine Colin | L'ouvrière couturière (robe vert sauge, fichu moutarde, tablier bleu nuit) | 34 ans | 1,60 m | femmes | [planche](planches/planche_ouvriere.png) |
| 6 | Clémence Aubry | La dame à la mode (robe à tournure rose ancien, toque à plume, ombrelle) | 30 ans | 1,67 m | femmes | [planche](planches/planche_tournure.png) |
| 7 | Hortense de Valmont | La doyenne (robe à crinoline bleu nuit, châle cachemire, coiffe, lunettes, canne) | 72 ans | 1,55 m | femmes | [planche](planches/planche_crinoline.png) |
| 8 | Toinette Morel | La modiste (robe vert amande à tournure, toque à fleurs, carton à chapeau) | 20 ans | 1,59 m | femmes | [planche](planches/planche_modiste.png) |
| 9 | Victor | Le gamin de Paris (casquette, veste trop grande, écharpe rouge, culotte, sabots) | 12 ans | 1,42 m | enfants | [planche](planches/planche_gamin.png) |
| 10 | Louise | La petite fleuriste (robe bleue, pinafore blanc, bonnet à rubans, bouquet) | 10 ans | 1,30 m | enfants | [planche](planches/planche_fleuriste.png) |

## Planches

- **Une planche par personnage** : `planches/planche_<personnage>.png` — face, trois quarts, profil, portrait (buste), comparaison d'échelle, description de la tenue, palette. 1 960 × 1 706 px.
- **Planches contact** :
  - `planches/contact_hommes.png` — les 4 hommes (Auguste, M. Delacour, Émile, Gustave)
  - `planches/contact_femmes.png` — les 4 femmes (Séraphine, Clémence, Hortense, Toinette)
  - `planches/contact_enfants.png` — les 2 enfants (Victor, Louise)
- **Ensemble à l'échelle** : `planches/ensemble_echelle.png` — les 10 personnages côte à côte à la même échelle (300 px/m), du plus grand au plus petit, pieds au sol.

## Vues seules (JPEG)

`vues/<personnage>_<vue>.jpg` pour chaque personnage : `front` (face), `34` (trois quarts), `side` (profil), `bust` (portrait), `duo` (comparaison d'échelle avec un personnage existant du jeu importé tel quel dans la même scène : à gauche le nouveau modèle, à droite l'ancien, avec une règle graduée — 1 trait = 10 cm).

- Hommes et Victor : `passant_bourgeois.glb` (1,84 m avec chapeau)
- Femmes et Louise : `mme_berthe.glb` (1,80 m avec chapeau)

## Méthode

- **Blender 4.5.18 LTS headless**, moteur **Cycles CPU** (24 échantillons + débruitage), studio neutre 3 lumières, fond clair, caméra 85 mm, 680 × 980 px (duo : 1120 × 840).
- **Géométrie 100 % construite par scripts Python** (aucune image ni maillage généré par IA) :
  - Tête : base anatomique **Human Base Meshes v1.4.1** (Blender Studio, CC0) retravaillée par script (morphologie, peinture de peau par sommets : lèvres, joues, orbites, rides, taches de rousseur), yeux, paupières, sourcils, cils, cheveux, moustaches, favoris et barbe générés en volume.
  - Corps, vêtements, chapeaux, accessoires : maillages procéduraux (profilages, lofts, tubes) et matières PBR procédurales (laine, soie, satin, velours, dentelle, paille, feutre, cuir, tweed, velours côtelé, tricot).
  - Mains : **Human Base Meshes** (main réaliste CC0) posée, tournée et refermée par script.
- **Composition des planches** : Python + Pillow (polices Noto Sans / Noto Serif, licence OFL).
- **Temps** : environ 2 h 15 de travail effectif (outil, 10 personnages, itérations visuelles, 50 rendus finaux, planches, publication). Rendu final : ~25 s par vue sur 4 cœurs.
- **Coût** : 0 € (Blender libre, base CC0, calcul CPU, aucun service payant).

## Limites connues (à lire avant de comparer)

- **Ce ne sont pas des modèles prêts pour Godot** : ce sont des personnages de contrôle rendus en image. Pas de squelette, pas d'animation, pas d'optimisation (LOD, UV, textures) — les personnages existants du jeu (`.glb`) ont tout cela.
- **Rendu Cycles uniquement** : l'éclairage studio et les matières procédurales ne sont pas transposables tels quels dans Godot ; un passage en GLB demanderait des textures bakées et un travail d'intégration.
- **Visages et cheveux stylisés** : les visages viennent d'une seule base retravaillée (morphologie + peinture, pas 10 sculpts indépendants) ; les cheveux sont des volumes coiffés par script, sans mèches guides.
- **Mains simplifiées** : une seule main de base, posée par script ; les doigts ne sont pas individuels sur les prises d'accessoires (canne, ombrelle, carton, bouquet) — visible de près sur les portraits.
- **Points faibles assumés** : l'artisan Gustave (manches de chemise épaisses, tablier très graphique) ; la tournure de Clémence (le pan drapé dans le dos est discret, la robe se lit presque comme une robe droite de face) ; le bonnet de Louise (rubans roses un peu raides) ; Victor paraît un peu plus que 12 ans sur le portrait.
- **Échelle** : hauteurs mesurées au sommet du crâne, chapeaux non comptés, sauf pour les personnages existants (hauteur de leur boîte englobante, chapeau compris : 1,84 m et 1,80 m). Les chapeaux ajoutent 5 à 11 cm au-dessus de la taille indiquée.
- Les étoffes restent plus propres et moins texturées que celles des modèles existants (le passant bourgeois et Mme Berthe ont des motifs peints plus riches) ; en revanche la variété de silhouettes, d'âges et de tenues est plus large.
