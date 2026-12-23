# Passe 11 — finitions de look : ciel, papier peint, grand magasin, ombres, H24-14 (avant / après)

16 captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe, script `game/scripts/capture_p11.gd`), sans retouche. `avant/` = état de départ (tip `1ec498c9` de la branche `freebuff/979fa85e95f787ebc0a4097e`, fin de la passe 10), `apres/` = état de la passe 11 ; mêmes caméras, même graine, même heure de jeu.

| Plan | Avant → Après |
|---|---|
| `01_rue` | ciel bleu pâle et horizon blanc délavé → ciel peint p11 assombri (gris-bleu en haut, or en bas) raccordé au brouillard `#e0c8a2`, soleil plus net (flou 1,2, portée 36 m), rue plus profonde et chaude |
| `02_cireur` | cireur, clients et tabouret dans une lumière douce → mêmes personnages, ombres portées plus nettes sur les pavés, lumière ambrée |
| `03_rue_hud` | rue + HUD, sans nom flottant → idem, fond de rue réchauffé, ombres du cireur, du tabouret et des clients lisibles sur les pavés |
| `04_boniment` | bulle 3D « LA FLEURISTE / « Allez, d'accord… » », horizon très clair → même scène, fond de rue assombri et raccordé à la brume dorée |
| `05_echoppe` | mur vert sauge uni, parquet terne, aucune ombre sous la table → papier peint 1880–1900 (rayures sauge, rosaces 8 pétales, losanges, filets vieil or) avec carte normale, plancher ambré, ombres sous la table et le cireur, ambiance d'intérieur chaude |
| `06_etabli` | établi 3D (lampe à pétrole, chaussure, brosse, mallette, caisse en laiton) → inchangé : l'établi garde l'ambiance extérieure de la passe 10 (seul le mur vert bouteille compte) |
| `07_boutique` | salle laiteuse, plafonnier sans ombre → ambiance d'intérieur (ambiante colorée basse, sans brume), plafonnier à ombre portée, papier vert et or, acajou, marbre, tapis et parquet plus profonds |
| `08_grand_magasin` | présentoirs de verre opaques blanc-cassé, fonds de rayons blancs, tout clair → verres transparents (chaussures, boîtes, tampons et plateaux velours visibles), fonds de rayons bronze/caramel, vitres chaudes, papiers et bois teintés, laiton et or, tapis rouge et damier noir et blanc, 3 plafonniers à ombre + appoint froid |

## Ce qui a changé

### 1. Grand magasin : matière et relief, allées lisibles
- `interieurs.gd` : `_habiller_grand_magasin()` remplace les matériaux du GLB au palier 3 (aucun modèle, aucune texture du GLB modifiés) :
  - **verres** : `verre` / `verre_epaissi` des 2 `presentoir_verre_gm*` → `gm_verre` (transparent, alpha 0,15, rugosité 0,04) ; `rayon_chaussures*` → `gm_verre_fond` (0,56 ; 0,48 ; 0,34, métal 0,45, rugosité 0,20) ; `coque_grand_magasin` → `gm_vitre` (translucide chaud, émission 0,25) ;
  - **matières texturées teintées** (`src.duplicate()`, texture d'origine conservée) : papier peint ocré (0,82 ; 0,75 ; 0,62), plâtres moins blancs, plafond (0,80 ; 0,73 ; 0,62), marbre plus lisse (rugosité 0,14), acajou / ébénisterie / chêne plus profonds, carrelage (rugosité 0,30), tapis ;
  - **couleurs unies remplacées** : or, or mat, laiton, laiton poli, laiton vieilli, velours bordeaux / vert / bleu / or, fer vert, fer ;
  - **éclairage** : 3 plafonniers chauds `#ffdcb4` 0,78 avec ombres (`SHADOW_DUAL_PARABOLOID`, bias 0,08, normal bias 2,0, flou 1,5) + 1 appoint froid `#e6ecff` 0,24 sans ombre.

### 2. Ciel au bout de la rue
- `street_world.gd` : nouveau panorama `rue_ciel_panorama_p11.png` (2048×1024, peint par `game/tools/faire_textures_p11.py` : bleu-gris en haut, or en bas, raccord au brouillard), énergie 0,90, `fog_sky_affect` 0,22, brume `#e0c8a2` densité 0,0072, ambiante 0,44, contraste 1,15, soleil `shadow_blur` 1,2, portée 36 m.
- Mesuré sur le panneau de ciel (x 580–700) : avant y 0–60 (170, 206, 225) / y 300–360 (249, 249, 246) ; après (166, 166, 160) / (216, 195, 154).

### 3. Papier peint de l'échoppe
- `rue_papier_echoppe.png` + carte normale `rue_papier_echoppe_n.png` (512×512, répétable : rayures sauge, rosaces 8 pétales, losanges, perles, filets vieil or) ; `look.gd` : `ms_papier_echoppe` = texture + normale (intensité 0,7), échelle 0,55, rugosité 0,9.

### 4. Ombres portées et ambiance des intérieurs
- Ombres : 3 plafonniers du grand magasin, plafonnier `#ffd2a2` 0,95 de la boutique, lampe du plafond de l'échoppe (`echoppe.gd`), toutes en `SHADOW_DUAL_PARABOLOID` (bias 0,08, normal bias 2,0, flou 1,5) ; soleil de la rue plus net.
- `Interieurs.env_interieur()` : fond ciel p11 (énergie 0,55), ambiante colorée `#e8dac6` 0,38, pas de brume, ACES exposition 0,98 / blanc 1,16, glow 0,20, contraste 1,05, saturation 0,95 ; posée sur la caméra seulement en salle (`game.gd _process`), retirée en rue et à l'établi (`game_extra.gd enter_bench`).

### 5. H24-14 — rue nettoyée hors |x| = 12
- `game/tools/nettoyer_rue_h24_14.py` (sans Blender, idempotent) : 6 nœuds `rue_reperes_*` retirés, 24 sommets de la moulure sud ramenés à x = −12,00 ; GLB 62 → 56 nœuds, 1 413 368 octets (blob `47b86ef3…`, sha256 `965628e2…`). `probe_rue.gd` : 0 matériau hors bornes ; `probe_p11.gd` : 29 OK, 0 KO.

## Chiffres (moyenne R/G/B, écart-type, sur l'image entière)

| Plan | Avant | Après |
|---|---|---|
| `01_rue` | (143,0 / 129,5 / 108,9), σ 74,6 | (141,6 / 114,8 / 80,8), σ 72,5 |
| `05_echoppe` | (121,8 / 107,1 / 73,4), σ 52,1 | (134,8 / 101,6 / 52,5), σ 77,6 |
| `07_boutique` | (103,0 / 92,2 / 74,3), σ 68,4 | (89,2 / 71,6 / 47,2), σ 82,2 |
| `08_grand_magasin` | (145,8 / 133,6 / 119,1), σ 88,6, 9,1 % de pixels > 235 | (123,6 / 95,0 / 71,8), σ 101,7, 8,3 % > 235 |

## Note sur les captures
- `capture_p11.gd` (copie de `capture_p10.gd` avec sortie `captures-p11/`) ; `_vers_echoppe()` appelle maintenant `game._process(0.016)` après `debug_enter_shop()` pour que l'ambiance d'intérieur soit appliquée avant le gel de la capture (l'échoppe capturée montre le rendu réel).
- `06_etabli` est identique à la passe 10 : l'ambiance de salle n'est pas appliquée à l'établi.

## Ce qui reste
- Grand magasin : pas de vrai miroir (pas de réflexion temps réel) et papier peint sans carte normale ; le papier peint de l'échoppe s'étire en biais sur la tranche de mur près de la porte ; géométrie Blender non rouverte (H24-14 fait dans le GLB par script).
- Voir `tests-h24/BUGS_H24.md` (dépôt du jeu) : « Ouvert ».
