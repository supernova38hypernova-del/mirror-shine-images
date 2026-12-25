# MIRROR SHINE — captures de la passe 23 (24 décembre 2026)

Prises par `work/p23/capture_p23.gd` : Godot 4.8 stable, Xvfb + llvmpipe (OpenGL), 1280×720, son en Dummy.
Parcours réel : menu → Options (FR puis EN) → Jouer → rue → dialogue passant (4 options, dernier bouton) →
client au tabouret → E zoom sur la chaussure → mallette 3D (survol brosse) → frottage de 3 zones → fin à 100 %
(les 3 autres zones ≥ 90 %) → E rendre la chaussure (payé 19 €, panneau du client → réponse) → récap → lendemain
→ rue en anglais → menu EN → menu ES → Jugar → rue ES.
Fin du script : `CAPTURES_P23 TERMINEES ok=true shots=15`.

| Fichier | Ce que montre la capture |
|---|---|
| `p23_01_menu.png` | Menu de départ simple : chaussure illustrée, titre, **Jouer / Paramètres / Quitter**, sans eShop ni prix |
| `p23_02_options_langue_fr.png` | Paramètres ouverts depuis le menu, langue Français sélectionnée |
| `p23_03_options_langue_en.png` | Paramètres en anglais (langue English sélectionnée) → le jeu bascule en direct |
| `p23_04_rue_grand_plan.png` | Rue de Paris, grand plan (jour), lumière baissée |
| `p23_05_client_tabouret.png` | Client installé sur le tabouret dans la rue (pas de changement de scène), chaussure et mallette posées |
| `p23_06_zoom_chaussure_sale.png` | E : zoom sur la chaussure sale (propreté 15 %), taches visibles, aide : zones non frottées qui clignotent |
| `p23_07_mallette_ouverte_survol_brosse.png` | Mallette 3D ouverte (6 outils), survol de la brosse : outil levé, halo jaune doux, libellé « Brosse pour cirer » |
| `p23_08_frottage_en_cours.png` | Frottage au clic gauche maintenu : la saleté part par endroits, propreté en hausse |
| `p23_09_zoom_chaussure_propre.png` | Chaussure propre à 100 %, reflet, prête à être rendue (E) |
| `p23_10_retour_rue_apres_cirage.png` | Retour à la rue après E : client payé (caisse 0 € → 19 €, « Miroir ! ») et son panneau de parole à 4 options |
| `p23_11_dialogue_passant.png` | Dialogue d'un passant : 4 options (Proposer un cirage / Parler de la boutique / Complimenter / Saluer et passer son chemin) |
| `p23_12_rue_en.png` | Rue en anglais (lendemain de tournée) : HUD et textes traduits |
| `p23_13_menu_en.png` | Menu de départ en anglais (Play / Settings / Quit) |
| `p23_14_menu_es.png` | Menu de départ en espagnol (Jugar / Ajustes / Salir) |
| `p23_15_rue_es.png` | Rue en espagnol après « Jugar » : HUD et textes traduits |

Limites : rendu logiciel llvmpipe sous Xvfb (pas de vrai GPU ni d'écran physique) ; le son n'a jamais été écouté.
