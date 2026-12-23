# Passe 13 — captures avant / après

Captures 1280×720 rendues par le jeu (Xvfb :98 + `--rendering-driver opengl3` + llvmpipe), sans retouche, par `game/scripts/capture_p13.gd`.

- `apres/` : 5 plans — `05_echoppe`, `07_boutique`, `08_grand_magasin`, `09_boutique_m3`, `10_grand_magasin_m3`.
- `avant/` : `09_boutique_m3` et `10_grand_magasin_m3` rejoués avec `--sans-m3` (les 3 meubles M3 masqués), même cadrage. Pour `05`, `07` et `08`, l'avant est dans `../passe12/avant/` (mêmes caméras, avant les changements de la passe 13).

| Plan | Avant → Après |
|---|---|
| `05_echoppe` | ombre polygonale sombre au sol, reflet 320×180 flou → ombre polygonale disparue (coque sans ombre cube), reflet 480×270 + netteté 0,35 |
| `07_boutique` | verre des vitrines murales opaque, reflet flou → verre transparent (`bt_verre`, chaussures visibles), article sur les présentoirs, reflet plus net, ombres des meubles conservées, ombre douce sous le lustre |
| `08_grand_magasin` | 3 plafonniers à ombre, reflet flou → 1 plafonnier à ombre + ombres douces des 3 lustres, reflet plus net, articles dans les vitrines |
| `09_boutique_m3` | coin est vide (mur vert, lambris) → `mur_chaussures` (4 rayons, chaussures exposées), `chauffeuse`, `presse_a_cirer` |
| `10_grand_magasin_m3` | coin nord-est près de la caisse 14 sans meubles M3 → `mur_chaussures` au mur nord, `banquette` verte, `chauffeuse` |

Changements : miroirs 480×270 + netteté 0,35 sans MSAA (atlas SubViewport 512) ; une seule lumière à ombre par salle, coque / tapis / enseignes / mezzanine / lustres sans ombre cube ; fausses ombres douces des lustres ; verre transparent en boutique ; stock de 3 à 5 articles par présentoir ; meubles M3 des paliers 2–3 ; audio ; souris libre. Mesure A/B llvmpipe (médianes, 5 intervalles) : échoppe 784 → 762 ms/image (−22 ms, bruit), grand magasin 2 131 → 1 030 ms/image (−1 101 ms, −52 %). Suites : 415 / 174 / 126 / 213 / 11 / 38 / 47 / 105 / 102 / 1335 / 16 / 37 / 32 OK ; `probe_p4` 15/15, `probe_rue` 56 surfaces, `probe_p11` 29 OK, `probe_p12` 62 OK, `probe_p6_room` OK, `probe_p13` 132 OK.
