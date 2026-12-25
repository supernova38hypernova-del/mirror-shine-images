# Passe 29 — fin des défauts de silhouette : 9 robes, entrejambe assis, doigts des hommes, panneau CAISSE

Captures Godot 4.8 (llvmpipe + Xvfb :98 ; aucun GPU réel, i/s non représentatifs) — 1280×720, qualité Moyen.
Branche de travail `freebuff/979fa85e95f787ebc0a4097e` ; `main` intacte. 81 PNG + `MESURES_p29.txt`.

## 1) Les 6 autres clientes assises + les 3 déjà faites (9 robes au total) — 58 PNG

- **Avant / après en jeu** (3 vues : face, trois quarts, profil) pour les 9 : `p29_<cliente>_<vue>_avant.png` /
  `p29_<cliente>_<vue>_apres.png`. Avant = `passe 27` pour les 6 autres, `passe 28` pour `artiste`, `jeune_fille`,
  `comtesse`. `cliente_elegante` a en plus `assise` et `dos34` avant / après.
- **Planches de contrôle** : `planche_{face,troisquart,profil}_9_avant_apres.png` (9 clientes × avant / après).
- **Méthode** (`work/p29/plis29_build.py`) : reconstruction des 9 GLB depuis la base propre `p26/build` (= état
  p27 pour les 6 autres) avec le champ « out » : crêtes des plis bombées vers l'extérieur (`dr = +A·cr`,
  `cr = 0,5 + 0,5·cos(6φ)`), ourlet ondulé dans les creux (`dy = +B·(1 − cr)`), `s = smooth((0,70 − y)/(0,70 − 0,30))`,
  drap en double face sur les matériaux déplacés. **Aucun os, aucun poids, aucun clip touché.**
  Amplitudes A / B (m) : artiste 0,057 / 0,030 ; jeune_fille 0,048 / 0,025 ; comtesse 0,060 / 0,032 ;
  mme_berthe 0,044 / 0,026 ; boulangere 0,044 / 0,026 ; bourgeoise 0,044 / 0,026 ; cliente_elegante 0,053 / 0,032 ;
  dame_agee 0,044 / 0,026 ; dame_pressee 0,039 / 0,023.
- **Garde-fous sur les 5 poses** (`work/p29/verif_build.py`, 9 clientes) : **0 sommet sous le sol** partout
  (ymin assis 0,016–0,039 m) ; **0 triangle étiré hors assis** (repos, marche, bras levés, dos tourné) ;
  `creux` (z centre − flancs, assis) **positif partout** (+0,055 à +0,128 m) : plus de fente centrale.
- **5 poses avant / après × 2 personnages** (`work/p29/rendu5.py`, 4 vues par pose : face, profil, trois quarts, dos) :
  `planche_5poses_{mme_berthe,cliente_elegante}_{avant,apres}.png` (repos, marche, assis tabouret, bras levés, dos tourné).

## 2) Doublure visible entrejambe, assis (les 3 déjà corrigées) — 3 PNG

- `zoom_assis_{artiste,jeune_fille,comtesse}_avant_apres.png` : gros plan en jeu sur le giron assis (vue face, même
  cadrage avant / après, agrandi ×1,5). Avant (passe 28) : fente sombre verticale entre les genoux (repli avant du champ
  p28). Après (passe 29) : panneau continu, plis bombés et ourlet ondulé, plus d'ouverture sombre.
  Mesure 3D : creux centre − flancs passé de négatif à **+0,055 / +0,065 / +0,065** (artiste / jeune_fille / comtesse).

## 3) Doigts des hommes assis — 8 PNG

- **Avant / après en jeu** : `p27_homme_mains_avant.png` / `p29_homme_mains_apres.png` (client barbu assis, gros plan
  mains sur les genoux), `p27_homme_assis_avant.png` / `p29_homme_assis_apres.png`, et pour un second client
  `p29_homme2_assis_apres.png` / `p29_homme2_mains_apres.png` (vieux monsieur).
- `mains_ingame_barbu_avant_apres.png` : comparaison agrandie (avant en haut, après en bas).
- `mains_repos_avant_apres.png` : maillage de repos main droite (côté + face avant), avant / après (rendu
  `work/p29/render_hand.py`).
- **Méthode** (`work/p29/doigts_build.py`) : les 14 personnages masculins V2 (6 clients + 8 passants) partagent le même
  maillage de mains (11 785 sommets par main, 100 % `Hand.L` / `Hand.R` ; aucun os de doigt). Dans le maillage seul :
  flexion de repos retirée à 60 % (`θ(s) = 0,60·τ·s^2,2` autour de l'articulation, pulpe comprise) et index écarté du
  majeur de 7,5° (abduction vers +z). **Aucun os, poids ou clip modifié.**
  Mesures : recul max des pulpes **13,7 mm** en x, **6,0 mm** en z ; `|x|` moyen de la pulpe de l'annulaire 0,2880 →
  **0,2765** ; écart de z index / majeur 0,0305 → **0,0336** ; **0 triangle retourné** sur les 14 GLB.

## 4) Panneau 3D « CAISSE » à l'entrée du grand magasin — 5 PNG

- `gm_entree_avant_p27.png`, `gm_entree_avant_p28.png` (panneau vers x 455–570, à ~70 px du panneau HUD de gauche) /
  `gm_entree_apres.png`, `gm_entree_apres2.png` (panneau vers x 545–660 : **~+90 px** à droite, dégagé du HUD) ;
  `gm_panneau_apres.png` : plan rapproché du comptoir, panneau « CAISSE » lisible sur ses deux pieds.
- **Méthode** (`work/p29/panneau_caisse.py`, `ensemble_grand_magasin.glb` seul) : le panneau (lettres et liseré `or` :
  7 composantes, 7 903 sommets ; panneau noir `etiquette_noire` : 96 sommets ; deux pieds `laiton_poli` : 160 sommets)
  est translaté de **(+0,28, 0, −0,22) m** sur le plateau de marbre du comptoir-caisse : x 0,229–0,731 →
  **0,509–1,011**, z −0,139..−0,052 → **−0,359..−0,272** (plateau x ±1,05, z ±0,46). Rien d'autre n'a bougé.
