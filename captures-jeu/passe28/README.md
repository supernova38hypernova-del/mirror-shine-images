# Passe 28 — nuit plus sombre que le jour, ourlet des robes, sol du grand magasin

Captures Godot 4.8 (llvmpipe + Xvfb :98 ; aucun GPU réel, i/s non représentatifs) — 1280×720, qualité Moyen.
Branche de travail `freebuff/979fa85e95f787ebc0a4097e` ; `main` intacte. Pas de build Windows.

## 1) Nuit (12 PNG + 1 planche) — `p28_[avant_]rue_{midi,crepuscule,23h,4h}.png`

Luminance moyenne de l'écran entier (rue, HUD inclus ; `work/p26/luminance.py`, même outil avant / après) :

| heure | avant p28 | après p28 |
|---|---|---|
| midi 12 h 30 | 0,206 | 0,206 |
| crépuscule 19 h 24 | 0,280 | 0,160 |
| 23 h | 0,233 | **0,108** |
| 4 h | 0,224 | **0,102** |

- Cible « rue nuit ≈ 0,10–0,14 contre ≈ 0,20 le jour » : 23 h 0,108, 4 h 0,102, midi 0,206 (nuit = 52 % du jour).
- Ce qui change (`cycle_jour.gd`) : lune 0,65 → 0,62 (couleur froide #a9b9e4), appoint 0,09, ambiance 0,44 (#97abda),
  ciel 0,26, exposition 1,03, brume #1a2540 densité 0,0066, ciel #070f26 / horizon #1b2c4e / sol #10172a,
  halo 0,45, disque 0,85 ; crépuscule 19 h 24 et aube 5 h 48 réécrits (facteurs nuit 0,70 et 0,40) ; clés de jour inchangées.
- Ce qui change (`street_world.gd`) : lampadaires portée 14,5 → 8,5 m, atténuation 1,0 → 1,9 ; devantures portée 10 → 6,5 m,
  atténuation 0,9 → 1,5 ; bases 1,25 / 1,90 / 1,25 : 5 points chauds locaux, la chaussée reste sombre.
- Lisibilité du cirage à 23 h (`p28_cirage_23h.png`, contraste de médianes, `work/p28/contraste.py`) :
  pied 0,004 / sol voisin 0,201 → **4,64:1** ; mallette 0,000 / 0,201 → **5,03:1** ;
  invites « TUTO 1/4 » **8,15:1** et « E — Zoomer » **8,16:1**. Zoom : `p28_cirage_zoom_23h.png`.
- `p28_nuit_avant_apres.png` : planche 4 heures, avant en haut, après en bas.

## 2) Ourlet avant des robes (44 PNG) — `artiste`, `jeune_fille`, `comtesse`

- **Avant / après en jeu** (3 vues : face, trois quarts, profil) : `p28_avant_<cliente>_{face,troisquart,profil}.png`
  (passe 27) et `p28_<cliente>_{face,troisquart,profil}.png` (passe 28) ; planches `p28_<cliente>_avant_apres.png`.
- **5 poses** (`work/p28/plis_eval.py`, rendu géométrique 4 vues : face, profil, trois quarts, dos) :
  `p28_[avant_]<cliente>_{repos,marche,assis_tabouret,bras_leves,dos_tourne}.png` — repos, marche,
  assis sur le tabouret, bras levés (`boniment_appel` clé 12), dos tourné (`attente_client`).
- **Méthode** (`work/p28/plis_build.py`, maillage seul ; aucun os, poids, clip ni JSON de jupe modifié) : plis radiaux
  bombés **vers l'extérieur** (crêtes +3,0 cm à ±0°, ±60°, ±120° ; creux laissés à la surface d'origine → rien n'entre
  dans les jambes) et ourlet ondulé (+2,0 cm dans les creux), champ nul sous le genou (le giron reste intact),
  normales recalculées, drap déjà rendu sur ses deux faces (cull désactivé).
- **Garde-fous mesurés sur les 5 poses** (`plis_eval.py`, 3 clientes) : aucun sommet sous le sol (0 partout),
  hauteur mini de l'ourlet 0,039–0,069 m assis, 0,051–0,062 m debout, 0,115–0,138 m en marche ; aucun triangle étiré
  (> ×5) debout, en marche, bras levés ou de dos (assis : 386 / 267 / 658 triangles étirés, comme avant la passe).
- **Ourlet au repos** : z_max 0,310 (artiste) / 0,267 (jeune_fille) / 0,335 m (comtesse brocade), ondulation ≥ 1 cm.
- Limite connue : en gros plan, l'entrejambe assis laisse voir la doublure sombre (la jupe n'est plus un plan rigide).

## 3) Sol du grand magasin (11 PNG) — carrelage 4×4

- **3 vues avant / après** : `p28_avant_{gm_entree,gm_sol,int_p3}.png` et `p28_{gm_entree,gm_sol,int_p3}.png` ;
  planche rapprochée `p28_gm_sol_avant_apres.png` (avant à gauche, après à droite).
- **Texture** : `p28_carrelage_avant.png` / `p28_carrelage_apres.png` / `p28_carrelage_apercu.png` (2×2 textures = 4 m de sol) /
  `p28_carrelage_loin.png` (réduite à 128 px = mip 3, joints fondus).
- `work/p28/faire_textures_p28.py` régénère `rue_carrelage_gm_p26.png` (même nom, même emprise 2 m × 2 m, carreaux 0,5 m) :
  16 carreaux tous différents (teinte, dérive chaude/froide, veinage orienté, voile d'usure, salissure de bord, éclats
  d'angle), joints 0,60 cm (au lieu de 0,75) en mortier gris-brun 0,30 (au lieu de 0,40 beige).
  Mesures : moyenne 0,369 (avant 0,413 ; bornes p26 0,30–0,55 respectées), max 0,669 (< 0,99), clairs ≈ 0,62 / foncés ≈ 0,16
  (damier conservé), variation entre carreaux clairs 0,07 / foncés 0,06.

## 4) `dame_agee` — vérification des 5 triangles restants (1 TXT)

`p28_dame_agee_5poses.txt` (`work/p28/verif_dame_agee.py`) : sur les 5 poses, 0 triangle pincé **exposé**.
Les 5 triangles pincés de la jupe (repli `FAB_silk_aubergine` du genou droit en pose assise, rapport d'aire 0,12–0,15)
restent couverts par la nappe avant ; en bras levés, 9 triangles de corsage pincés sont couverts aussi ; repos,
marche et dos tourné : 0. Les décors de taille exclus de la jupe (`M_jet`, `FAB_ribbon_gold`) se pincent en pose assise
(94 triangles) mais font partie des micro-perles d'origine, invisibles sur les captures.

## 5) Revue à l'œil des 65 captures `passe27/` (aucune capture p28 dédiée)

Fait : 39 `p27_*.png`, 12 gros plans `dame_agee/`, 12 `normales/` avant / après, 2 planches.
Rien de clairement faux à corriger dans cette passe en plus des points déjà traités (ourlet des 3 robes, sol du GM, nuit).
Reste noté : (a) robes des 6 autres clientes (mme_berthe, dame_pressee, bourgeoise, boulangere, cliente_elegante, dame_agee) :
silhouette de cloche rigide à facettes une fois assises (même limite que les 3 robes corrigées, hors périmètre) ;
(b) doigts des hommes assis en pince sur les genoux (limite du modèle) ; (c) panneau 3D « CAISSE » devant le HUD en vue
d'entrée du GM ; (d) planche « OCCASIONS » : lignes de texte décoratives illisibles à distance (voulu).
