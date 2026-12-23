# Captures réelles du jeu — MIRROR SHINE

Captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe), sans retouche. Dossier par passe :

- `passe10/` — **passe 10** : noms flottants retirés, lookdev chaud — `avant/` et `apres/` (8 plans chacun) + `README.md`.
- `passe9/` — **passe 9** : contrôle à l'œil (12 images) + `README.md`.
- Passe 8 : 6 images à la racine (tableau en bas de page).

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
