# Passe 18 — options, qualité graphique et caméra rapprochée (24 décembre 2026)

Captures réelles 1280 × 720 sous Xvfb :98 (Godot 4.8 stable, Compatibility / opengl3, Mesa llvmpipe = rendu logiciel CPU, sans GPU), branchées sur la branche de travail `freebuff/979fa85e95f787ebc0a4097e` (fusion `849a3305` de `freebuff/bugs-testeurs` incluse). Script de capture : `work/p18/capture_p18.gd` (hors dépôt).

## Caméra 3e personne : avant (passe 17, 6 m) → après (passe 18, 3,4 m au-dessus de l'épaule)

| Fichier | Vue |
|---|---|
| `p18_cam_avant_rue.png` / `p18_cam_apres_rue.png` | Rue, même joueur (0 ; 0,6), même yaw 0,55 / pitch 0,30 : la rue et le banc restent lisibles, le cireur est vu de plus près, légèrement à gauche du centre. |
| `p18_cam_avant_echoppe.png` / `p18_cam_apres_echoppe.png` | Échoppe (palier 1) : 3 clients assis, boîte à cire et comptoir visibles. |
| `p18_cam_avant_boutique.png` / `p18_cam_apres_boutique.png` | Boutique (palier 2) : le tapis, la cliente au fauteuil et les vitrines restent dans le cadre. |
| `p18_cam_avant_grand_magasin.png` / `p18_cam_apres_grand_magasin.png` | Grand magasin (palier 3) : comptoir, présentoirs et clients ; la caméra est ramenée dans les limites de la salle. |

Dans les trois salles, la caméra est bornée aux murs, ramenée le long du segment joueur → caméra devant les meubles (marge 0,24 m) et passe au-dessus d'eux (`y ≥ 1,96 m`) s'il n'y a aucun point libre. Molette bornée à 1,8–5,8 m (3,4 m par défaut).

## Interface : menu pause et panneau Options

| Fichier | Vue |
|---|---|
| `p18_ui_pause.png` | Rue, `Échap` : carte papier « Pause » (Reprendre / Options / Quitter le jeu), HUD 150 €, 0 / 4 clients. |
| `p18_ui_options.png` | Options : qualité Bas / Moyen / Haut, description du profil, curseurs Musique et Effets, case Plein écran, ligne i/s mesurée (7 i/s, 141,3 ms sur llvmpipe), Fermer. |

Tout changement s'applique tout de suite (`scripts/reglages.gd`) et s'écrit dans la sauvegarde JSON du joueur (clé `reglages`), relue au lancement.

## Trois qualités : Bas / Moyen / Haut (défaut : Moyen)

| Fichier | Vue |
|---|---|
| `p18_q_bas_rue.png` | Rue en Bas : ombres coupées, 1 passant, rendu 3D 75 %, les trois clients du banc restent détaillés (figurines v1 au-delà de 10 m). |
| `p18_q_moyen_rue.png` | Rue en Moyen : ombres d'origine, 2 passants, reflets 480×270 MSAA 2×. |
| `p18_q_haut_rue.png` | Rue en Haut : soleil 4 splits 52 m, 3 passants, reflets 640×360 MSAA 4×, portée 240 m. |
| `p18_q_bas_boutique.png` | Boutique en Bas : aucune ombre portée (sol plat), reflets gelés. |
| `p18_q_moyen_boutique.png` | Boutique en Moyen : ombres du plafonnier et du joueur. |
| `p18_q_haut_boutique.png` | Boutique en Haut : même scène, atlas d'ombres 1024 en salle. |
| `p18_q_bas_miroir.png` | Miroir de la boutique en Bas : verre statique chaud (pas de rendu temps réel). |
| `p18_q_haut_miroir.png` | Miroir de la boutique en Haut : reflet réel 640×360, MSAA 4×. |

## FPS mesurés (llvmpipe, CPU seul, sans GPU)

`work/p18/bench_p18.gd` → `work/p18/mesures_fps.json` : Xvfb :98 1280 × 720, 8 images de chauffe puis 3,0 s de temps réel, UI affichée, caméra 3e personne par défaut, monde vivant ; Intel Xeon E-2386G, 4 cœurs, llvmpipe (LLVM 20.1.2).

| Lieu | Bas i/s (ms/image, pire) | Moyen i/s (ms/image, pire) | Haut i/s (ms/image, pire) |
|---|---|---|---|
| Rue | 5,2 (192 ms, 218 ; n=16) | 1,8 (550 ms, 672 ; n=6) | 1,4 (712 ms, 820 ; n=5) |
| Échoppe | 3,6 (275 ms, 374 ; n=12) | 1,1 (931 ms, 1 035 ; n=4) | 1,4 (732 ms, 742 ; n=5) |
| Boutique | 3,7 (270 ms, 361 ; n=12) | 1,5 (675 ms, 740 ; n=5) | 2,4 (409 ms, 444 ; n=8) |
| Grand magasin | 2,1 (473 ms, 530 ; n=7) | 0,4 (2 795 ms, 2 999 ; n=2) | 0,3 (3 058 ms, 3 058 ; n=1) |

Coût isolé en profil Moyen : ombres en rue 550 → 259 ms sans ombres (3,9 i/s, n=12), soit ≈ 291 ms par image ; reflets en boutique 675 → 414 ms sans reflets (2,4 i/s, n=8), soit ≈ 262 ms.

Limites : ces chiffres valent pour un rendu logiciel sur CPU (pas de carte graphique mesurée) ; mesures courtes (4 à 16 images, 1 à 2 au grand magasin) sur CPU partagé, l'écart boutique Haut 2,4 i/s contre Moyen 1,5 i/s est du bruit de mesure. Le grand magasin reste le lieu le plus lourd (grande salle, miroir large, ombres) ; Bas y divise le temps d'image par ~6.
