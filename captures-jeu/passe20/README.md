# Passe 20 — monde continu et vivant : ciel, ville, cycle jour / nuit, thème sombre sur la 3D (24 décembre 2026)

Captures réelles sous Xvfb :98 (Godot 4.8 stable, Compatibility / opengl3, Mesa llvmpipe = rendu logiciel CPU, **sans GPU**), 1280 × 720, prises sur la branche de travail `freebuff/979fa85e95f787ebc0a4097e` du dépôt `mirror-shine-game` (passe 20). **40 PNG**, tous relus à l'œil (deux séries : `work/p20/capture_p20.gd` puis `work/p20/capture_p20_fix.gd`, hors dépôt, pour les vues 14, 15, 19, 38, 39 et 40).

Aucun changement d'économie, de dialogues, de caméra, de réglages de qualité ni de la nouvelle interface : s'ajoutent le ciel shader continu, la ville continue autour de la rue, l'horloge et son cycle (soleil / lune, ciel, ombres, lampadaires) et la plaque d'heure sous la caisse.

## Ce que montrent les captures

| # | Fichier | Ce que l'on voit |
|---|---|---|
| 01 | `p20_01_rue_matin_0800.png` | Rue, caméra de jeu + HUD, **matin 8 h 06** (« MATIN · 8 H 06 » sous la caisse) : lumière du matin de la passe 19 (soleil #ffd7a2, 2,10). |
| 02 | `p20_02_rue_journee_1230.png` | **Journée 12 h 37** : soleil haut, rue claire, ombres courtes, plaque « JOURNÉE · 12 H 37 ». |
| 03 | `p20_03_rue_apresmidi_1650.png` | **16 h 51** : lumière qui descend, jaune plus chaud. |
| 04 | `p20_04_rue_coucher_1820.png` | **Coucher 18 h 24** : soleil bas orangé, façades éclairées de biais, ombres longues. |
| 05 | `p20_05_rue_soir_1930.png` | **Soir 19 h 31** : crépuscule mauve, lampadaires allumés à 80 %, vitrines chaudes, clients lisibles. |
| 06 | `p20_06_rue_nuit_2200.png` | **Nuit 22 h 06** : lune bleutée, lampadaires et devantures allumés, pavés chauds, clients, invites et joueur lisibles. |
| 07 | `p20_07_rue_aube_0548.png` | **Aube 5 h 54** : ciel rosé, dernières lanternes allumées ; l'horloge indique « NUIT · 5 H 54 » (la nuit court jusqu'à 6 h). |
| 08 | `p20_08_haut_1230.png` | **Vers le haut** (12 h 30) : ciel bleu dégradé pur, aucun vide noir au-dessus des toits. |
| 09 | `p20_09_est_1230.png` | Rue prolongée vers l'**est** : maisons texturées (pierre, brique, commerces), la rangée en T ferme l'horizon, ciel au-dessus. |
| 10 | `p20_10_ouest_1230.png` | Rue prolongée vers l'**ouest** : même continuité, aucun décor qui s'arrête net. |
| 11 | `p20_11_bout_est_1230.png` | Depuis le bout est de la rue jouable : les deux côtés continuent, la rangée de fond bouche la perspective. |
| 12 | `p20_12_arriere_est_vers_ouest_1230.png` | **En arrière** depuis le bout est (x = 38, y = 9) : la rue prolongée, ses toits et la rangée de fond, sans coupure. |
| 13 | `p20_13_arriere_ouest_vers_est_1230.png` | **En arrière** depuis le bout ouest : même vue inverse. |
| 14 | `p20_14_arriere_jeu_1230.png` | **Caméra de jeu retournée** (derrière l'épaule), 12 h 30 : le côté atelier (enseigne, banc, lampadaire, pavés), HUD et plaque d'heure visibles. |
| 15 | `p20_15_arriere_diag_haut_1230.png` | **En arrière et vers le haut** : la rue réelle (rideau, vitrine) suivie de la rue prolongée jusqu'à la rangée en T, ciel bleu. |
| 16 | `p20_16_coin_est_1230.png` | Côté est au coin de la boutique : la façade réelle passe sans rupture aux maisons de la rue prolongée. |
| 17 | `p20_17_nuit_haut_2200.png` | **Vers le haut, de nuit** : étoiles, façades et fenêtres allumées, lampadaires. |
| 18 | `p20_18_nuit_est_2200.png` | Rue prolongée **de nuit** : étoiles, fenêtres et lanternes allumées, pavés éclairés, clients visibles. |
| 19 | `p20_19_nuit_arriere_jeu_2200.png` | **Caméra de jeu retournée, de nuit** (HUD, « NUIT · 22 H 07 ») : flaque de lumière chaude du lampadaire, joueur, banc, pavés lisibles. |
| 20 | `p20_20_aube_est_0548.png` | Aube vers l'est : rue prolongée dorée, dernier lampadaire allumé. |
| 21–24 | `p20_2{1,2,3,4}_echoppe_{matin,journee,soir,nuit}.png` | **Échoppe** (palier 1), caméra de jeu + HUD, 8 h 07 / 12 h 37 / 19 h 31 / 22 h 07 : la pièce suit l'heure (teinte, reflets du ciel, lampes) et reste lisible. |
| 25–28 | `p20_2{5,6,7,8}_boutique_{matin,journee,soir,nuit}.png` | **Boutique** (palier 2), mêmes quatre moments : jour clair, soir plus chaud, nuit plus basse. |
| 29–32 | `p20_2{9},30,31,32_gm_*` | **Grand magasin** (palier 3) : matin, journée, soir (teinte ambrée), nuit (plus sombre, lisible). |
| 33 | `p20_33_sombre_rue_1230.png` | **Thème sombre à midi 12 h 36** : HUD sombre et **monde 3D assombri** (soleil 0,68×, ambiance 0,68×, ciel 0,52×, exposition 0,88×, brume 0,60×) — la rue est nettement plus sombre qu'en thème clair, clients et vitrines restent lisibles. |
| 34 | `p20_34_sombre_rue_2200.png` | **Thème sombre de nuit 22 h 07** : assombri moins fort la nuit (facteurs interpolés), lampadaires à 95 %, clients lisibles. |
| 35 | `p20_35_sombre_est_2200.png` | Thème sombre, rue prolongée de nuit : étoiles, façades bleutées, lanternes et fenêtres allumées. |
| 36 | `p20_36_sombre_echoppe_1230.png` | Thème sombre, **échoppe à midi** : pièce assombrie (ambiance ×0,58, exposition ×0,86, lampes ×0,72), HUD sombre. |
| 37 | `p20_37_sombre_echoppe_2200.png` | Thème sombre, **échoppe de nuit** : pièce sombre mais lisible (clients, sol, meubles). |
| 38 | `p20_38_etabli_nuit_2200.png` | **Établi de nuit 22 h** : l'ambiance d'atelier (chaude, 0,34) et les trois lampes gardent la table, la chaussure et la brosse éclairées. |
| 39 | `p20_39_arriere_diag_ouest_1230.png` | **En arrière et vers le haut, côté ouest** : boutique réelle puis rue prolongée et rangée en T, ciel. |
| 40 | `p20_40_etabli_journee_1230.png` | **Établi de journée 12 h 30** : même cadrage que 38, aspect de la passe 19 conservé. |

## Relecture à l'œil — ce qui a été corrigé pendant la passe

- **Boîtes flottant dans le ciel** au-dessus des toits de la rue prolongée : c'étaient les souches de cheminée posées trop haut ; elles sont maintenant sur les toits (z ±6,5) et le ciel est dégagé (08).
- **Fenêtres de la ville trop brillantes** la nuit : émission réduite (vitres allumées 1,15, 20 % des fenêtres, 32 % des vitrines), la nuit reste crédible (18, 35).
- **Thème sombre de nuit** : les facteurs francs du jour rendaient la nuit noire ; ils sont interpolés par le facteur `nuit` (34, 35).
- **Établi de nuit** : la première capture (38) était presque noire — le ciel de nuit n'éclaire plus l'atelier ; `cycle_jour.gd` passe l'établi en ambiance chaude d'atelier (SOURCE_COLOR) et `enter_bench` / `_finish_bench` / `start_tournee` rappellent `rafraichir_monde()`.
- **Lampadaires** : la suite dédiée a montré que les OmniLight des lampadaires et des trois devantures n'étaient pas appliquées (mauvais niveau du dictionnaire : `world["lampes"]` au lieu de `world["lights"]["lampes"]`) — corrigé, énergies réelles 3,4 / 1,55 / 1,05 la nuit (06, 18, 19).
- **Vues « derrière les toits » en survol** (1res poses des captures 14, 15, 19 et 39) : la caméra tombait dans les combles ou sur un toit, et les vues aériennes montraient un décor de diorama (toits blancs, murs arrière nus, brume crème) hors de portée du joueur (la caméra de jeu reste dans la rue, x ±11,8 m). Remplacées par des vues **en arrière depuis la rue** (caméra de jeu retournée, diagonales vers le haut) : ce sont les seules vues que le joueur peut avoir.

## Ce qui n'a pas été vu

- Aucun **GPU réel**, aucun écran physique, aucune main humaine : tout est rendu par llvmpipe (CPU) sous Xvfb.
- Les **arrières des rangées de fond** (faces opposées à la rue) sont des volumes simples sans fenêtres : jamais visibles depuis la rue (la caméra y reste), donc non détaillés.
- Le rendu de la **ville à 70 m et 240 m** (profils Bas et Haut) n'a été regardé qu'en profil Moyen sur ces captures ; les suites vérifient les portées et la continuité géométrique, pas le rendu.
