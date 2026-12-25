# Passe 27 — normales 1024² en BC5, dame_agee sans micro-angles, QC des captures p26

Captures Godot 4.8 (llvmpipe + Xvfb ; aucun GPU réel) — 1280×720, qualité Moyen.
Branche de travail `freebuff/979fa85e95f787ebc0a4097e` ; `main` intacte.

## 1) 29 robes + 3 intérieurs + 7 vues hors robes (`p27_*.png`)

État après la passe 27 (QC des captures de la passe 26 + normales BC5) :

- `p27_<cliente>_{face,profil,troisquart}.png` — 9 clientes assises (dont `p27_dame_agee_*`) ;
  `p27_cliente_elegante_{assise,dos34}.png` en plus.
- `p27_int_p1.png` échoppe (lambris vert bouteille éclairci : il rendait noir en p26) ;
  `p27_int_p2.png` boutique ; `p27_int_p3.png` grand magasin (plateau de marbre et carrelage adoucis,
  joints et veines lisibles).
- `p27_rue_jour.png`, `p27_homme_assis.png`, `p27_homme_tissu.png`, `p27_zoom_chaussure.png`,
  `p27_gm_entree.png`, `p27_gm_comptoir.png`, `p27_gm_marbre.png`.

## 2) `dame_agee/` — gros plans avant / après (6 vues × 2)

`avant_{bas_face,bas_gauche,bas_droite,cote_gauche,cote_droit,dessus}.png` (passe 26) et
`apres_*.png` (passe 27). Les perles de jais (`M_jet`) et le ruban doré (`FAB_ribbon_gold`) ne suivent
plus les os de jupe : plus d'éclats dorés ni de triangles pincés à la taille (mesure : 131 → 5 triangles
pincés, 401 → 140 arêtes pincées, 0 sommet sous le sol, les 5 restants sont cachés dans l'entrejambe).
Planche : `dame_agee_zoom_avant_apres.png` (2 vues, avant en haut, après en bas).

## 3) `normales/` — avant / après recompression BC5 (6 vues × 2)

`avant_<vue>.png` (normales 1024² non compressées, RGBA8) et `apres_<vue>.png` (BC5 / RGTC2,
`compress/mode=2`, `compress/normal_map=1`), pour 6 vues sans autre changement :
`rue_jour`, `rue_nuit`, `homme_assis`, `homme_tissu`, `zoom_chaussure`, `int_p2`.
Écart moyen ≤ 0,26 %, PSNR 34,7–56,3 dB, énergie hautes fréquences ratio 1,001–1,009 (aucune surface
aplatie ni bruitée). Planche de recadrages ×2 : `normales_crops_final.png`.
Mémoire texture : −77 à −91 Mo par vue (titre 485,1 → 399,8 Mo ; échoppe 530,2 → 444,8 ; grand magasin
679,9 → 589,2 ; détail dans `work/p27/logs/normales_mesures.txt` du dépôt de travail).
