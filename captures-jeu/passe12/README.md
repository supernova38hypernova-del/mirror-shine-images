# Passe 12 — papier peint, carte normale, miroirs temps réel, ombres portées (avant / après)

16 captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe, script `game/scripts/capture_p12.gd`), sans retouche. `avant/` = état de départ (tip `4a9f6476`, fin de la passe 11), `apres/` = état livré de la passe 12. Mêmes 8 plans, même cadrage que la passe 11.

| Plan | Avant → Après |
|---|---|
| `01_rue` | rue haussmannienne, cireur, clients, HUD → inchangé (aucune retouche de la rue en passe 12) |
| `02_cireur` | cireur, clients et tabouret → inchangé |
| `03_rue_hud` | rue + HUD, sans nom flottant → inchangé |
| `04_boniment` | bulle 3D du boniment → inchangé |
| `05_echoppe` | papier peint étiré en biais sur la tranche près de la porte (normales de sommets inversées + triplanaire), aucune ombre sur le parquet, pas de miroir → papier peint à la même échelle sur tous les murs (UV planaires 0,55 tour/m), ombres portées de la lampe du plafond (clientes, fauteuils, table sur le parquet), miroir laiton vieilli au mur ouest au-dessus de la banquette avec reflet temps réel (comptoir, plafonnier, mur) |
| `06_etabli` | établi 3D → inchangé (l'établi garde l'ambiance extérieure) |
| `07_boutique` | miroir doré au-dessus de la cheminée en verre gris uni, plafonnier sans ombre → miroir doré avec reflet temps réel (lustre, papier peint, comptoir), ombres portées du comptoir, du présentoir et des clientes sur le parquet |
| `08_grand_magasin` | panneau beige uni dans la niche du rayon 08 (pas de reflet), papier peint lisse, aucune ombre des meubles → miroir doré dans la niche avec reflet temps réel de la salle, papier peint à carte normale (rosaces et filets gaufrés), ombres portées (colonnes, comptoirs, présentoirs, clientes) sur le damier et le tapis |

## Ce qui a changé

### 1. Papier peint de l'échoppe : UV planaires par face
- Cause : la face sud intérieure de `rue_echoppe_papier_echoppe` (mur de la porte) avait ses normales de sommets inversées ; le triplanaire monde choisit son axe sur la normale → motif étiré et moiré.
- `look.gd` → `Look._papier_echoppe_uv()` (idempotent) : surface reconstruite avec UV planaires par face à 0,55 tour/m, normales géométriques, matériau `look_ms_papier_echoppe_uv` (même texture + carte normale, triplanaire désactivé).

### 2. Carte normale du papier peint du grand magasin
- `game/tools/faire_textures_p12.py` → `assets/textures/rue/rue_papier_gm_n.png` (512×512, répétable, dérivée de l'albédo du GLB, force 3,8) ; branchée sur `gm_papier_peint_gm` (`normal_scale` 0,85).

### 3. Miroirs temps réel
- `game/scripts/miroirs.gd` : SubViewport 320×180 + caméra miroir réfléchie, frustum cadré sur le miroir, shader projectif non éclairé, ambiance de la salle en tonemap linéaire ; caméras miroir limitées à la couche 1, salles et triangles derrière chaque miroir en couche 2 (`*_hors_miroir`) ; SubViewport coupé hors salle et hors champ.
- Trois miroirs : `MiroirEchoppe` (1,42×0,98, mur ouest), `MiroirBoutique` (verre du `miroir_dore_11`, 1,02×1,76, cadre doré du modèle), `MiroirGrandMagasin` (niche du rayon 08, 2,02×0,95).

### 4. Ombres portées
- Le rendu Compatibility ignore `SHADOW_DUAL_PARABOLOID` → `SHADOW_CUBE` sur la lampe de l'échoppe, le plafonnier de la boutique et les 3 plafonniers du grand magasin ; les lustres ne projettent plus d'ombre (taches en chapelet sur les sols et les murs).

### 5. FPS des miroirs (llvmpipe, 1280×720, 2 passes alternées, même caméra)

| Salle | sans miroir | avec miroir dans le champ | écart |
|---|---|---|---|
| échoppe | 2 213 ms/image (0,45 im/s) | 2 572 ms/image (0,39 im/s) | +16 % |
| grand magasin | 3 797 ms/image (0,26 im/s) | 4 824 ms/image (0,21 im/s) | +27 % |

Hors champ : 0 mise à jour, SubViewport coupé. Les FPS absolus de llvmpipe ne veulent rien dire ; seul l'écart compte. Le miroir ajoute ~1 500 draw calls (échoppe) et ~4 400 (grand magasin) : la salle et ses ombres cube re-rendues dans le SubViewport (320×180 = 6 % de l'écran en pixels).

## Chiffres (moyenne R/G/B, écart-type, sur l'image entière)

| Plan | Avant | Après |
|---|---|---|
| `05_echoppe` | (134,8 / 101,6 / 52,5), σ 77,6 | (100,5 / 73,7 / 38,4), σ 67,1 |
| `07_boutique` | (89,2 / 71,6 / 47,2), σ 82,2 | (85,3 / 69,5 / 46,3), σ 81,6 |
| `08_grand_magasin` | (126,6 / 97,7 / 75,4), σ 102,9, 29,1 % > 235 | (111,4 / 85,0 / 64,1), σ 95,6, 22,3 % > 235 |

## Ce qui reste
- H24-14 non refait avec Blender (pas de Blender ni de `.blend` dans le dépôt) : GLB nettoyé de la passe 11 conservé.
- Miroirs : SubViewport 320×180 (flou léger de près, pas de MSAA) ; lustres sans ombre ; ombres cube plus coûteuses que les ombres du soleil.
- Voir `tests-h24/BUGS_H24.md` (dépôt du jeu) : « Ouvert ».
