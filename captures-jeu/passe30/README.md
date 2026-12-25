# Passe 30 — captures et mesures (25 décembre 2026)

Rendu logiciel llvmpipe + Xvfb :98, 1280×720, profil Moyen (sauf mention). Originaux dans `work/p30/`.

- `visages/` — 18 personnages V2 (4 femmes : `dame_agee`, `comtesse`, `artiste`, `jeune_fille` ; 14 hommes :
  `client_*`, `passant_*`) : `avant_<id>_{face,troisquart}.png` et `apres_<id>_{face,troisquart}.png` (caméra à 0,70 m,
  fov 28, lumière neutre), recadrages comparatifs `compare_<id>_{face,troisquart}.png` (4 femmes, avant | après) et
  montages `montage_femmes_*.png`, `montage_hommes_troisquart.png`. Lissage du prim peau seul (≤ 4,0 mm).
- `panneau/` — panneau d'améliorations de la rue : `avant_2m`, `apres_2m`, `avant_8m`, `apres_8m`, `montage.png`
  (4 vues), `zoom8m.png` (recadrage x2), `crops_avant_apres.png` (en-tête recadré x3 à 2 m, panneau à 8 m),
  `crop_*_2m.png`, `crop_*_8m.png`. En-tête « AMÉLIORATIONS » : or `ms_enseigne` sur bandeau noir, 0,99 × 0,113 m.
- `miroirs/` — `miroir_p{1,2,3}_{avant,apres}.png` (échoppe, boutique, grand magasin ; joueur à 0,9 m du miroir),
  essais ×2 écartés `x2_p{2,3}_apres.png`, `miroirs_p30.txt` (résolutions et netteté relevées).
- `MESURES_p30.txt` — arêtes vives avant/après des visages, vérification 5 poses, contraste WCAG du panneau
  (3,30:1 → 6,85:1 à 2 m ; 10,5:1 à 8 m), FPS llvmpipe des miroirs (médianes de 3, 5 images, bruit ±30 %).
