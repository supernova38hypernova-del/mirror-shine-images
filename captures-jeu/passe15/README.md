# Passe 15 — MIRROR SHINE

Captures 1280×720 rendues par le jeu Godot 4.8 (`--rendering-driver opengl3` sous Xvfb + llvmpipe, souris virtuelle `xdotool`), sans retouche.

## `comparatifs/` — avant (passe 14) / après (passe 15), côte à côte

Chaque planche fait 2560 × 776 px : à gauche **AVANT — passe 14**, à droite **APRÈS — passe 15** (mêmes plans, même caméra libre, HUD masqué ; `work/p15/banc_rendu.gd -- --out=av|ap`).

| Planche | Avant → Après |
|---|---|
| `R1_rue_bout_avant_apres.png` | fond de rue vide et ciel plat → horizon de toits parisiens dans la brume (façades, cheminées, dôme sur tambour, flèche d'église) et panorama `rue_ciel_panorama_p11.png` réécrit |
| `R2_gm_ensemble_avant_apres.png` | enduits unis → enduits marbrés triplanaires (`rue_platre_gm/_n`), cadres de miroirs en bronze vieilli (`rue_miroir_bronze`), vitres à reflet de jour (`rue_vitre_gm`) |
| `R3_gm_galerie_avant_apres.png` | même salle côté galerie : enduits, plâtre du plafond, bronze des fonds de miroirs |
| `R4_bois_etabli_avant_apres.png` | acajou plus riche (`rue_bois_r`), brosse et chaussure brune patinée visibles au cadre dès l'ouverture |
| `R5_cuir_echoppe_avant_apres.png` | cuirs noirs et patinés grainés (`rue_cuir_n`, 9 DEFS cuir/chaussure) |
| `R6_boutique_avant_apres.png` | contrôle : boutique peu touchée (cuirs plus doux), pas de régression |

Surcoûts mesurés sous llvmpipe (bruit élevé ; blocs A/B/B/A de 6 images pour les petits effets) : horizon rue −44 ms (−10 %, dans le bruit), cartes normales des cuirs +35 ms (+5 %), acajou ±13 ms (bruit), textures du grand magasin +276 / +289 ms (+6–7 %) sur une vue libre lourde. Ombres (atlas 512 + capsules) et miroirs (MSAA 2×) de la passe 14 inchangés.

## `controle/` — captures de contrôle (HUD, histoire, bugs corrigés)

| Image | Ce qu'elle montre |
|---|---|
| `ap_rue_mallette.png` | rue au départ : HUD, bandeau « CARNET DE GRAND-PÈRE · CHAPITRE I — LE BANC », mallette GLB réelle près du tabouret |
| `ap_carte_berthe.png` | carte de dialogue « MME BERTHE » (1/6, Continuer) — le nom n'apparaît que là |
| `ap_entree_echoppe.png` | entrée dans l'échoppe (palier 1) : cadrage trois quarts automatique (yaw 0,45 / pitch 0,28), façade nord masquée, aucun panneau noir |
| `ap_etabli_ouverture.png` | établi à l'ouverture : chaussure brune et brosse visibles au cadre, HUD chaussure/ceinture |
| `ap_entree_boutique.png` | entrée dans la boutique (palier 2) : cadrage −0,85 / 0,34, comtesse ciblée « E — Parler à la comtesse » |
| `ap_entree_grand_magasin.png` | entrée dans le grand magasin (palier 3) : cadrage 0,85 / 0,36, aucun panneau noir |
| `p15s_bug3_etabli_chaussure.png` | capture de la sonde souris réelle (xdotool) : chaussure au cadre (cuir > 30 %) |

Détail des vérifications : `docs/steam/tests-h24/BUGS_H24.md` (Passe 15) dans `mirror-shine-game`, branche `freebuff/979fa85e95f787ebc0a4097e`.
