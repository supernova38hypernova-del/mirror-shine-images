# Passe 26 — captures (25 décembre 2026)

Rendu réel Godot 4.8, 1280×720, Xvfb :98 + Mesa llvmpipe (OpenGL logiciel), profil Moyen.
Scripts : `work/p26/capture_robe.gd` (clientes), `work/p26/capture_int.gd` (intérieurs).

## Robe des 9 clientes assises (zoom tabouret) — 29 PNG

Pour chacune des 9 clientes (`artiste`, `boulangere`, `bourgeoise`, `cliente_elegante`, `comtesse`, `dame_agee`, `dame_pressee`, `jeune_fille`, `mme_berthe`) :

- `p26_<id>_face.png` : assise de face
- `p26_<id>_profil.png` : assise de profil
- `p26_<id>_troisquart.png` : assise de trois quarts
- en plus pour `cliente_elegante` : `p26_cliente_elegante_assise.png` (plan large de l'assise au tabouret), `p26_cliente_elegante_dos34.png` (trois quarts dos, retombée derrière le tabouret)

Contrôlé à l'œil : toutes assises sur le tabouret, la robe retombe sur les genoux puis au sol devant, sur les côtés et derrière ; aucun pied de tabouret ni bois ne traverse la robe ; aucun sommet sous le tabouret ; aucun pincement ; plis plausibles.

## Intérieurs avant / après — 6 PNG

- `p26_int_p1_avant.png` / `p26_int_p1.png` : échoppe (p25 / p26 ; luminance moyenne 0,212 → 0,214, inchangée)
- `p26_int_p2_avant.png` / `p26_int_p2.png` : boutique (0,425 → 0,396 ; ≥ 0,99 : 3,97 → 3,40 %)
- `p26_int_p3_avant.png` / `p26_int_p3.png` : grand magasin (0,343 → 0,324 ; ≥ 0,99 : 12,49 → 1,63 % ; p95 1,000 → 0,970) — sol à carreaux à joints (variation par carreau), plateaux de comptoir en marbre veiné, acajou ciré
