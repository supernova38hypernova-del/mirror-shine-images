# MIRROR SHINE — captures de la passe 24 (25 décembre 2026)

Prises par `work/p24/capture_p24.gd` : Godot 4.8 stable, Xvfb + llvmpipe (OpenGL), 1280×720, son en Dummy.
Parcours réel : menu FR → Paramètres (clic English puis Español : la session bascule en direct) → retour
Français → Jouer → rue jour → rue nuit → dialogue passant → client au tabouret → E zoom → mallette →
survol brosse → frottage de 3 zones → aide (halo doré doux) → chaussure propre (100 %) → paiement et
retour à la rue → rue EN → cirage EN → menu EN → menu ES → rue ES → cirage ES (cliente en robe) →
saut ESPACE (sommet) → échoppe, boutique et grand magasin (jour) → rue nuit large.
Fin du script : `CAPTURES_P24 TERMINEES ok=true shots=25`.

| Fichier | Ce que montre la capture |
|---|---|
| `p24_01_menu_fr.png` | Menu de départ en français (Jouer / Paramètres / Quitter) |
| `p24_02_options_fr.png` | Paramètres en français, langue Français sélectionnée |
| `p24_03_options_en.png` | Paramètres en anglais : la rue derrière est déjà en anglais (session en cours traduite) |
| `p24_04_options_es.png` | Paramètres en espagnol : la rue derrière passe en espagnol |
| `p24_05_rue_jour_fr.png` | Rue de Paris le jour (grand plan, lumière P24 baissée) |
| `p24_06_rue_nuit_fr.png` | Rue la nuit (lampadaires, vitrines chaudes, pas trop sombre) |
| `p24_07_dialogue_passant_fr.png` | Dialogue d'un passant (4 options + prix en gras) |
| `p24_08_client_tabouret_fr.png` | Client assis au tabouret dans la rue ; invites et tutoriel lisibles (ivoire + contour sombre) |
| `p24_09_zoom_chaussure_sale_fr.png` | E : zoom sur la chaussure sale (15 %), bouton « Rendre la chaussure (15 % propre) » |
| `p24_10_mallette_survol_brosse_fr.png` | Mallette ouverte, brosse survolée : outil levé, halo jaune doux, libellé serif « Brosse pour cirer » |
| `p24_11_frottage_en_cours_fr.png` | Frottage en cours (61 %), outil en main, toast d'instruction en haut au centre |
| `p24_12_aide_halo_doux_fr.png` | Aide : halo doré doux sur la zone sale après ~3,5 s sans geste, 61 % |
| `p24_13_chaussure_propre_fr.png` | Chaussure propre à 100 % : toast « Nettoyage terminé… » en haut, tuto 4/4 et invite E dégagés |
| `p24_14_retour_rue_apres_paiement_fr.png` | Retour à la rue après paiement (19 €) : panneau du client (4 options) |
| `p24_15_rue_en.png` | Rue en anglais (HUD, objectif, carnet, ceinture, prompt) |
| `p24_16_cirage_en.png` | Cirage en anglais : HUD, bouton « Hand back the shoe (15% clean) », libellé « Shining brush » |
| `p24_17_menu_en.png` | Menu de départ en anglais (Play / Settings / Quit) |
| `p24_18_menu_es.png` | Menu de départ en espagnol (Jugar / Ajustes / Salir) |
| `p24_19_rue_es.png` | Rue en espagnol (HUD, objectif, carnet, invite) |
| `p24_20_cirage_es.png` | Cirage en espagnol avec une cliente en robe : la chaussure reste visible devant la robe (groupe reculé de 0,30 m) |
| `p24_21_saut_fr.png` | Saut ESPACE au sommet (0,27 m au-dessus du sol) : le personnage est en l'air, pas de traversée du sol |
| `p24_22_echoppe_jour_fr.png` | Échoppe n° 14 (palier 1) le jour, lumière intérieure P24 |
| `p24_23_boutique_jour_fr.png` | Boutique (palier 2) le jour |
| `p24_24_grand_magasin_jour_fr.png` | Grand magasin (palier 3) le jour |
| `p24_25_rue_nuit_large_fr.png` | Rue la nuit, grand plan large (22 h 07) : façade, trottoir et pavé lisibles sans être lumineux |

Corrections visuelles faites grâce à ces captures : invites et tutoriel du cirage en ivoire avec contour
sombre (l'encre brune était illisible sur le pavé), libellé de survol en EB Garamond, toast du cirage
déplacé en haut au centre (il recouvrait le tuto et les invites en bas), groupe de cirage reculé de 0,30 m
pour les clientes en robe (la robe masquait la chaussure au zoom).

Limites : rendu logiciel llvmpipe sous Xvfb (pas de vrai GPU ni d'écran physique ; ~8 i/s, le saut a été
photographié au sommet en figeant l'arbre 0,16 s) ; le son n'a jamais été écouté (pilote Dummy).
