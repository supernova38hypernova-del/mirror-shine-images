# Captures réelles du jeu — MIRROR SHINE

Captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe), sans retouche. Dossier par passe :

- `passe17/` — **passe 17** : PNJ vivants — le panneau de choix de réponse (carte papier crème, 4 boutons laiton, clavier 1–4 ou clic, Échap) sur un passant qui accepte, un passant qui refuse et un client payé, puis les effets en jeu (Faire de la pub : réputation +2 ; Insulter : réputation −4 ; Négocier : +2 € de pourboire) — 6 captures 1280 × 720 prises par `probe_p17_souris.gd` (xdotool réel, Xvfb :98) + `README.md`.
- `passe16/` — **passe 16** : restes visuels de la passe 15 (miroir de l'échoppe avec verre de secours chaud hors champ puis vrai reflet, lambris vert bouteille recalibré, présentoir central et vitres de la coque de la boutique en verre transparent) — deux captures 1280 × 720, comparatifs p15 → p16 et deux cartes du « carnet de grand-père » (version 165 cartes) + `README.md`.
- `passe15/` — **passe 15** : 4 bugs de la passe 14 corrigés (caméra recadrée en trois quarts à l'entrée d'une salle sans moitié d'écran noire — façade nord masquée dans l'échoppe ; plus de « Mauvais outil » avec ESPACE maintenue entre deux étapes ; chaussure et brosse au cadre de l'établi ; cibles 3D sous un panneau HUD non cliquables), boucle narrative « Le carnet de grand-père » (17 étapes, 9 dialogues, accroches GLB réelles), rendu rapproché des Blender (horizon de toits parisiens, enduits marbrés + bronze + vitres du grand magasin, acajou et cuirs grainés) — `comparatifs/` (6 planches avant/après côte à côte), `controle/` (7 captures HUD, histoire, entrées des salles) + `README.md`.
- `passe14/` — **passe 14** : ombres cube moins chères (atlas 512 par salle + capsule d'ombre sous chaque personnage, −25 % échoppe et grand magasin), miroirs MSAA 2×, audio réel capté et analysé au spectre, souris réelle `xdotool`, partie complète au clavier et à la souris (8 captures) — `avant/`, `apres/`, `apres_msaa0/` + crops, `partie/`, `audio/` (mix, extraits, spectres, résultats) + `README.md`.
- `passe13/` — **passe 13** : miroirs plus nets (480×270, netteté 0,35, sans MSAA), ombres cube allégées (une lampe à ombre par salle, fausses ombres douces des lustres), verre transparent en boutique, stock de 3 à 5 articles par présentoir, meubles M3 des paliers 2–3 — `avant/` (09, 10) et `apres/` (05, 07, 08, 09, 10) + `README.md`.
- `passe12/` — **passe 12** : papier peint de l'échoppe (UV planaires, plus d'étirement), carte normale du grand magasin, vrais miroirs temps réel (échoppe, boutique, grand magasin), ombres portées en cube sur les meubles au sol — `avant/` et `apres/` (8 plans chacun) + `README.md`.
- `passe11/` — **passe 11** : finitions de look (ciel raccordé à la brume, papier peint à motif de l'échoppe, grand magasin habillé — verres transparents, bois, laiton, tapis —, ombres portées, ambiance d'intérieur) et H24-14 — `avant/` et `apres/` (8 plans chacun) + `README.md`.
- `passe10/` — **passe 10** : noms flottants retirés, lookdev chaud — `avant/` et `apres/` (8 plans chacun) + `README.md`.
- `passe9/` — **passe 9** : contrôle à l'œil (12 images) + `README.md`.
- Passe 8 : 6 images à la racine (tableau en bas de page).

## Passe 17 — résumé (détail : `passe17/README.md`)

| Image | Ce qu'elle montre |
|---|---|
| `p17_parole_passant_accepte.png` | passant qui a accepté (LA FLEURISTE) : panneau papier crème centré en bas, 4 réponses chiffrées (« 1 · Saluer et passer son chemin — sans effet » … « 4 · Raconter le carnet de grand-père — carte à débloquer, réputation +1 »), thème laiton, plaque d'aide du bas masquée |
| `p17_parole_passant_refuse.png` | passant qui a refusé (LE PRÊTRE) : Saluer / Draguer / Mentir / Insulter — réputation −4, il part fâché ; le panneau cite la dernière phrase du PNJ |
| `p17_parole_client_paye.png` | client payé (LE VIEUX MONSIEUR, 18 €) : Saluer / Négocier un pourboire (+2 € sur ce client, réputation −1) / Offrir un cirage (réputation +2, le client revient) / Raconter le carnet de grand-père |
| `p17_parole_apres_pub.png` | touche réelle « 2 » (Faire de la pub) : toast « LA FLEURISTE : « … » — Réputation +2 », note du HUD « Réputation : 102 · Cartes : 0 » |
| `p17_parole_insulte.png` | clic réel sur « Insulter » : toast « LE PRÊTRE : « Mon enfant… nous prierons pour vous. Adieu. » — Réputation −4 », note « Réputation : 98 · Cartes : 0 » |
| `p17_parole_negocier.png` | clic réel sur « Négocier » (LE VIEUX MONSIEUR) : caisse 18 → 20 €, toast « … — Pourboire +2 € », réputation inchangée |

Passe 17 : PNJ vivants — banques de répliques par PNJ et par contexte (30 entrées, 131 contextes, 243 répliques de base + variantes pluie / palier / heure / trait), tirage sans répétition immédiate, panneau de choix 2–4 réponses (touches 1–4 et clic), effets réels (pourboire, bonus de service, réputation, cartes de visite, clients qui reviennent, passant qui se ravise, légendaires vexés 3 jours). Sondes : `h24_parole.gd` 74 OK, `probe_p17_souris.gd` 23 OK, 24 suites vertes (dépôt du jeu, `docs/steam/tests-h24/BUGS_H24.md`, Passe 17).

## Passe 16 — résumé (détail : `passe16/README.md`)

| Image | Ce qu'elle montre |
|---|---|
| `p16_05_echoppe.png` | échoppe (même caméra que `capture_p13` plan 05) : le miroir du fond reflète la pièce, lambris vert bouteille, papier peint, porte sur la rue |
| `p16_07_boutique.png` | boutique (plan 07) : présentoir central en verre transparent avec ses articles (plus de bloc blanc lumineux), miroir doré, cabine, rayon vitré, comptoir |
| `comparaison_echoppe_p15_p16.png`, `comparaison_boutique_p15_p16.png` | haut : capture p15 (autre caméra) — miroir en panneau noir / présentoir central blanc lumineux ; bas : capture p16 |
| `carte_berthe_p16.png`, `carte_prologue_p16.png` | rue : cartes « MME BERTHE · 1/13 » et « LOUIS · 1/11 » du carnet (dialogues relus en 165 cartes), nom seulement dans la carte, bandeau d'objectif |

Passe 16 : « Le carnet de grand-père » mesuré au bot xdotool (165 cartes, 23 min 27 s), accroche de la caisse du grand magasin, animations des PNJ, musique des 4 lieux, restes visuels p15. Sondes : `probe_p16.gd` 112 OK, `probe_p15.gd` 74 OK, `probe_p15_souris.gd` 48 OK, 23 suites vertes (dépôt du jeu, `docs/steam/tests-h24/BUGS_H24.md`, Passe 16).

## Passe 15 — résumé (détail : `passe15/README.md`)

| Planche (avant → après) | Ce qui change |
|---|---|
| `R1_rue_bout` | fond de rue vide → horizon de toits parisiens dans la brume (dôme, flèche) + panorama réécrit |
| `R2_gm_ensemble`, `R3_gm_galerie` | enduits marbrés triplanaires, bronze des miroirs, vitres à reflet |
| `R4_bois_etabli` | acajou plus riche, brosse et chaussure brune au cadre |
| `R5_cuir_echoppe` | cuirs grainés (`rue_cuir_n`, 9 DEFS cuir/chaussure) |
| `R6_boutique` | contrôle, peu touchée |

4 bugs corrigés : caméra recadrée en trois quarts à l'entrée des salles sans moitié d'écran noire (façade `rue_facade_nord_vert_bouteille` masquée dans l'échoppe) ; plus de « Mauvais outil » si ESPACE reste tenue au changement d'étape ; chaussure visible au cadre de l'établi dès l'ouverture ; cibles 3D sous un panneau HUD non cliquables (carte de dialogue cliquable). Histoire : « Le carnet de grand-père », 17 étapes, 5 chapitres + épilogue, 9 dialogues, accroches objets/PNJ GLB réels, bourses 300 / 900 / 3 000 € remises en dialogue. Mesures llvmpipe : horizon et acajou dans le bruit, cuirs +5 %, grand magasin +7 % ; ombres et miroirs p14 inchangés. Sondes : `probe_p15` 58 OK, `probe_p15_souris` 48 OK (xdotool), 21 suites vertes.

## Passe 14 — résumé (détail : `passe14/README.md`)

| Plan | Avant → Après |
|---|---|
| `05_echoppe` | atlas 1024, personnages v2 projetants, miroir sans MSAA → atlas 512 + capsule d'ombre sous chaque personnage, ombres des meubles conservées, miroir MSAA 2× (diff moy. 1,14/255) |
| `07_boutique` | idem, reflet plus lissé, verre et ombres inchangés (diff moy. 3,93/255) |
| `08_grand_magasin` | idem, ombres des colonnes, présentoirs et clientes conservées (diff moy. 1,60/255) |
| `partie/01…08` | rue au départ, boniment LE PRÊTRE, établi « Lisser », fin « L'échoppe est à toi. », échoppe, boutique, vente au présentoir (Pinceau à cirage 9 €), grand magasin |

Ombres llvmpipe (médianes, ms/image) : échoppe 1 551 → 1 169 (−25 %), grand magasin 1 059 → 795 (−25 %) ; portée réduite et `BAKE_STATIC` sans gain ; sans ombre 730 / 647. Miroirs : MSAA 2× +121 ms échoppe (362 → 483) et +268 ms grand magasin (449 → 717). Audio : `mix_p14.wav` 185,28 s capté par ALSA, 0 fenêtre où les deux ambiances se superposent (265 fenêtres), caisse / cloche ×4 / seuil ×2 / achat / boniment / dialogues / pas retrouvés par corrélation. Souris réelle : `probe_p14_souris.gd` 54 OK (bug corrigé : porte du n° 14 cliquable côté rue) ; `partie_p14.gd` 8 captures, 0 souci ; `probe_p14.gd` 39 OK ; suites 415 / 174 / 126 / 1 335 OK ; `probe_p12` 62 OK, `probe_p13` 132 OK, `probe_p11` 29 OK, `probe_p4` 15/15 — 0 `SCRIPT ERROR`.

## Passe 13 — résumé (détail : `passe13/README.md`)

| Plan | Avant → Après |
|---|---|
| `05_echoppe` | ombre polygonale sombre au sol, reflet flou → ombre polygonale disparue (coque sans ombre cube), reflet 480×270 + netteté 0,35 |
| `07_boutique` | verre des vitrines murales opaque → verre transparent (chaussures visibles), article sur les présentoirs, reflet plus net, ombre douce sous le lustre |
| `08_grand_magasin` | 3 plafonniers à ombre → 1 plafonnier à ombre + ombres douces des 3 lustres, reflet plus net |
| `09_boutique_m3` | coin est vide → `mur_chaussures`, `chauffeuse`, `presse_a_cirer` (rejoué avec `--sans-m3` pour l'avant) |
| `10_grand_magasin_m3` | coin nord-est près de la caisse 14 vide → `mur_chaussures`, `banquette`, `chauffeuse` (avant `--sans-m3`) |

Miroirs 480×270 + netteté 0,35 sans MSAA ; 1 lumière à ombre par salle ; fausses ombres douces des lustres ; verre transparent en boutique ; stock 3–5 par présentoir ; meubles M3 ; audio ; souris libre. Mesure A/B llvmpipe (médianes) : échoppe 784 → 762 ms/image (−22 ms, bruit), grand magasin 2 131 → 1 030 ms/image (−1 101 ms, −52 %). Suites : 415 / 174 / 126 / 213 / 11 / 38 / 47 / 105 / 102 / 1335 / 16 / 37 / 32 OK ; `probe_p4` 15/15, `probe_rue` 56 surfaces, `probe_p11` 29 OK, `probe_p12` 62 OK, `probe_p6_room` OK, `probe_p13` 132 OK.

## Passe 12 — résumé (détail : `passe12/README.md`)

| Plan | Avant → Après |
|---|---|
| `01_rue` … `04_boniment` | inchangés (rue non retouchée) |
| `05_echoppe` | papier peint étiré en biais près de la porte, aucune ombre → papier peint à la même échelle partout (UV planaires 0,55 tour/m), ombres portées sur le parquet, miroir laiton vieilli avec reflet temps réel |
| `06_etabli` | inchangé |
| `07_boutique` | miroir doré en verre gris uni, plafonnier sans ombre → miroir avec reflet temps réel, ombres du comptoir, du présentoir et des clientes sur le parquet |
| `08_grand_magasin` | niche sans reflet, papier peint lisse, aucune ombre → miroir doré avec reflet temps réel, papier peint à carte normale, ombres des colonnes et des meubles |

FPS des miroirs (llvmpipe, 1280×720) : échoppe 2 213 → 2 572 ms/image (+16 %), grand magasin 3 797 → 4 824 ms/image (+27 %), coupé hors champ. Suites : 415 / 174 / 126 / 213 / 11 / 38 / 47 / 103 / 100 / 1638 / 16 / 37 / 32 OK ; `probe_p4` 15/15, `probe_rue` 56 surfaces, `probe_p11` 29 OK, `probe_p12` 60 OK.

## Passe 11 — résumé (détail : `passe11/README.md`)

| Plan | Avant → Après |
|---|---|
| `01_rue` | ciel bleu pâle, horizon blanc → ciel assombri gris-bleu et or, raccordé au brouillard `#e0c8a2`, soleil plus net |
| `02_cireur` | lumière douce → ombres portées plus nettes sur les pavés, lumière ambrée |
| `03_rue_hud` | rue + HUD, sans nom flottant → idem, fond de rue réchauffé, ombres lisibles |
| `04_boniment` | bulle 3D « LA FLEURISTE / « Allez, d'accord… » », horizon clair → fond de rue assombri, raccordé à la brume |
| `05_echoppe` | mur sauge uni, parquet terne, pas d'ombre → papier peint 1880–1900 (rayures, rosaces, losanges, filets or) + carte normale, plancher ambré, ombres sous la table et le cireur |
| `06_etabli` | établi 3D → inchangé (l'établi garde l'ambiance extérieure) |
| `07_boutique` | salle laiteuse, plafonnier sans ombre → ambiance d'intérieur, plafonnier à ombre, vert et or, acajou, marbre, tapis |
| `08_grand_magasin` | présentoirs opaques blanc-cassé, tout clair → verres transparents (chaussures et boîtes visibles), fonds de rayons bronze, papiers et bois teintés, laiton et or, tapis rouge, 3 plafonniers à ombre |

Changements : grand magasin habillé en code (`interieurs.gd _habiller_grand_magasin`), ciel `rue_ciel_panorama_p11.png` + brume qui teint le ciel (0,22), papier peint `rue_papier_echoppe(.png/_n.png)`, ombres portées (plafonniers du grand magasin et de la boutique, lampe du plafond de l'échoppe), ambiance d'intérieur `Interieurs.env_interieur()` (salle seulement), rue nettoyée hors |x| = 12 (H24-14 : 62 → 56 nœuds). Suites : 415 / 174 / 126 / 11 / 38 / 47 / 16 / 37 / 32 / 103 / 100 / 213 / 1638 OK, `probe_p11` 29 OK.

## Passe 10 — résumé (détail : `passe10/README.md`)

| Plan | Avant → Après |
|---|---|
| `01_rue` | lumière plate, ciel délavé → soleil chaud rasant, ombres longues, pavés et pierre en relief, brouillard doré |
| `02_cireur` | tons gris-bleu → étalonnage chaud, vitrines ambrées, cuir et bois profonds |
| `03_rue_hud` | **noms flottants au-dessus des têtes** → plus aucun nom au-dessus des personnages ; prompts E et HUD lisibles |
| `04_boniment` | bulle 3D sans nom → « LA FLEURISTE / « Allez, d'accord… » » le temps de l'échange ; HUD « LA FLEURISTE ACCEPTE — … » |
| `05_echoppe` | mur vert pâle, lumière terne → papier sauge, lambris vert foncé, parquet ambré, clientes colorées |
| `06_etabli` | établi terne, mur gris-vert → tache chaude de la lampe sur le mur vert bouteille, bois verni, cuir vert, laiton |
| `07_boutique` | salle laiteuse → papier vert et or, acajou brillant, marbre, caisse en laiton, cabine écarlate, clientes v2 |
| `08_grand_magasin` | tout blanc-cassé → murs crème pointés, colonnes vert et or, lustres, galerie, damier, clients v2 |

Changements : plus de nom flottant (nom seulement pendant l'échange, bulle 3D 2,6 s + HUD du boniment) ; lookdev (`street_world.gd` lumières/environnement, `look.gd` matières, `echoppe.gd` / `interieurs.gd` lumières intérieures) — aucun modèle, aucune texture modifiés. Sur `07`/`08`, l'image `avant` montre les figurines v1 (LOD non rafraîchi par la caméra de capture figée) ; `capture_p10.gd` appelle maintenant `_update_lod()` → clientes v2 dans `apres`.

## Passe 9 — contrôle à l'œil (détail : `passe9/README.md`)

12 images dans `passe9/` : relief des pavés et de la façade (H24-04), rue vue large, panneau et affichette du n° 14, clip neutre du cireur (H24-12), HUD rue, bulles du boniment, échoppe + HUD, vitrine en place (H24-11), établi 3D, HUD boutique, HUD grand magasin. Elles montrent aussi l'état « avant » du rendu (lumière plate) et les noms flottants, retirés à la passe 10.

## Passe 8 — premier rendu réel

Six captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe, script `game/scripts/capture_p8.gd`), sans retouche. Toutes > 100 Ko.

| Image | Palier | Ce qu'elle montre |
|---|---|---|
| `01_rue.png` | 0 — la rue | n° 14, cireur, 2 clients assis, tabouret, panneau « AMÉLIORATIONS », affichette « N° 14 — À LOUER », HUD 300 € / 0 € / 0 sur 4 |
| `02_entree_14.png` | 0 → 1 — entrée du n° 14 | porte du local, affichette, clients + ouvrier, prompt « E — Louer l'échoppe (300 €) — local n° 14 » |
| `03_echoppe.png` | 1 — l'échoppe | 3 clients assis (employé de bureau, bourgeoise, artiste), comptoir, HUD « 900 € pour agrandir » |
| `04_boutique.png` | 2 — la boutique | mur vert « MIRROR SHINE », comptoir-caisse, présentoir central, vitrines, clientes, tapis |
| `05_grand_magasin.png` | 3 — le grand magasin | colonnes de fonte, lustres, galerie, escalier, présentoirs de verre et rayons, clients |
| `06_presentoir_client.png` | 2 — gros plan présentoir | présentoir central, cireur devant (« E — Présentoir central : vendre Richelieu ciré (24 €) », « Présentoir — Vendre (E) »), cliente assise à côté |
