# persos-nouveaux / modeles — 10 personnages 1880 rigués et animés (Godot 4)

Modèles 3D **prêts pour le jeu** (format GLB, glTF 2.0) des 10 personnages de `persos-nouveaux/`.
Rien n'est intégré au jeu : `mirror-shine-game` n'a pas été touché. Échelle en mètres, pieds à z = 0.
Dans Godot, la scène importée contient `Rig_<perso>` (Skeleton3D + MeshInstance3D skinné) et un `AnimationPlayer`.
Le personnage regarde vers **+Z** à l'import (convention glTF) ; en Godot (avant = −Z) tourne-le de 180° (ou `rotation.y = PI`) selon l'usage.

## Contenu

- `modeles/<perso>.glb` — 10 modèles skinnés + animés (un seul maillage, une seule peau)
- `modeles/controles/<perso>_<anim>.jpg` — 28 feuilles de contrôle (une par animation et par personnage)
- ce README

## Les 10 modèles

| Fichier | Personnage | Os | Triangles | Animations | Marche : durée cycle | Pas | Vitesse à appliquer |
|---|---|---|---:|---|---:|---:|---:|
| `banquier.glb` | Auguste Vasseur (banquier) | 33 | 43 007 | idle, marche, s_asseoir, se_lever | 1,067 s (32 i) | 0,613 m | 1,15 m/s |
| `commercant.glb` | M. Delacour (commerçant) | 33 | 42 296 | idle, marche, s_asseoir, se_lever | 1,067 s (32 i) | 0,608 m | 1,14 m/s |
| `elegant.glb` | Émile Fauré (élégant) | 33 | 41 372 | idle, marche, s_asseoir, se_lever | 1,000 s (30 i) | 0,645 m | 1,29 m/s |
| `artisan.glb` | Gustave Mercier (artisan) | 33 | 40 846 | idle, marche, s_asseoir, se_lever | 1,133 s (34 i) | 0,551 m | 0,97 m/s |
| `ouvriere.glb` | Séraphine Colin (ouvrière) | 38 | 40 210 | idle, marche | 1,267 s (38 i) | 0,417 m | 0,66 m/s |
| `tournure.glb` | Clémence Aubry (dame à la mode) | 38 | 46 969 | idle, marche | 1,267 s (38 i) | 0,445 m | 0,70 m/s |
| `crinoline.glb` | Hortense de Valmont (doyenne) | 38 | 46 239 | idle, marche | 1,433 s (43 i) | 0,343 m | 0,48 m/s |
| `modiste.glb` | Toinette Morel (modiste) | 38 | 46 162 | idle, marche | 1,267 s (38 i) | 0,407 m | 0,64 m/s |
| `gamin.glb` | Victor (12 ans) | 33 | 39 744 | idle, marche | 0,833 s (25 i) | 0,570 m | 1,37 m/s |
| `fleuriste.glb` | Louise (10 ans) | 38 | 44 410 | idle, marche | 0,800 s (24 i) | 0,485 m | 1,21 m/s |

- **Budget** : 39 744 à 46 969 triangles par personnage (un seul mesh, 15 à 23 surfaces/matériaux), 1,7 à 2,0 Mo par GLB. C'est un budget « second plan / foule » ; pas de LOD.
- Les durées de `s_asseoir` (1,60 s) et `se_lever` (1,40 s) sont les mêmes pour les 4 hommes.

## Animations

Toutes les animations sont **cuites à 30 images par seconde** (une clé par image sur les os animés, interpolation linéaire ; seuls les canaux constants sont réduits à 2 clés).

| Nom dans Godot | Dans le GLB | Durée | Boucle | Contenu |
|---|---|---|---|---|
| `idle` | `idle-loop` | 4,00 s | oui (LOOP_LINEAR à l'import) | Repos : respiration, regard qui tourne, léger transfert de poids, jupe qui vit. Canne / ombrelle / parasol restent plantés au sol, tenus à la main ; carton à chapeau et bouquet suivent la main. |
| `marche` | `marche-loop` | 0,80 à 1,43 s | oui (LOOP_LINEAR à l'import) | Un cycle complet = 2 pas, **en place** (la racine ne se déplace pas). Attaque talon → pied à plat → pointe, bassin qui oscille, buste qui contre-tourne, bras opposé, jupe poussée par les genoux, accessoires tenus sans traverser le corps. |
| `s_asseoir` | `s_asseoir` | 1,60 s | non | Debout → assis. Départ identique à la fin de `idle` ; arrivée = pose assise (mains sur les genoux/cuisses, canne restée plantée au sol). |
| `se_lever` | `se_lever` | 1,40 s | non | Assis → debout. Départ = pose d'arrivée de `s_asseoir` ; arrivée = pose de `idle`. |

**À savoir pour le code du jeu :**
- Les noms se terminent par `-loop` dans le GLB : Godot 4 les importe sous le nom `idle` / `marche` avec le mode boucle déjà réglé (vérifié en 4.5.1). `s_asseoir` et `se_lever` restent en boucle désactivée.
- **Vitesse** : la marche est en place. Pour ne pas patiner, déplace le personnage à la vitesse du tableau (ex. 1,15 m/s pour Auguste) pendant que `marche` tourne ; si le jeu le fait avancer plus vite ou moins vite, les pieds patineront.
- **Enchaînements** : `idle ↔ marche` par fondu croisé (0,15–0,25 s) dans un `AnimationTree` ou `crossfade` ; `s_asseoir` se joue depuis `idle`, `se_lever` se joue depuis la dernière image de `s_asseoir`, puis on revient à `idle`.
- **Assise** : hauteur de siège prévue **0,45 m**, pieds au sol. Aucune chaise n'est incluse dans le GLB : le personnage s'assoit derrière lui, bassin reculé et descendu sur le siège pendant que les pieds restent au sol. Les femmes et les enfants n'ont pas `s_asseoir` / `se_lever`.
- La canne / l'ombrelle / le carton / le bouquet font partie du maillage skinné (os `prop.L` ou `prop.R`, enfant de la main) : rien à attacher côté jeu.

## Squelette (33 ou 38 os)

`root` → `hips` → `spine` → `chest` → `neck` → `head` → `chapeau` (chapeau, coiffe, toque, capeline, lunettes)
- `chest` → `shoulder.L/R` → `upper_arm.L/R` → `forearm.L/R` → `hand.L/R` → `thumb`, `index`, `middle`, `ring`, `pinky` `.L/.R` → `prop.L` / `prop.R` (objet tenu)
- `hips` → `thigh.L/R` → `shin.L/R` → `foot.L/R`
- `hips` → `jupe`, `jupe_av`, `jupe_ar`, `jupe_g`, `jupe_d` (5 os de robe, uniquement Séraphine, Clémence, Hortense, Toinette et Louise)
- `hips` → `jupe_av` → `jupe_ar` → `jupe_g` → `jupe_d` : chaîne des panneaux avant / arrière / gauche / droite de la robe (la jupe est poussée par les genoux, pliée quand on s'assoit)

Poids : chaque sommet est rattaché aux os avec des poids normalisés (somme = 1, aucun sommet sans poids) ; bras et jambes ont un pli progressif coude/genou ; les accessoires tenus, le chapeau et les chaussures sont rigides sur leur os.

## Feuilles de contrôle — ce qui a été vérifié à l'œil

Chaque feuille = plusieurs images successives (temps en secondes à gauche), en colonnes : **face**, **profil**, **squelette** (même pose, os visibles en jaune/cyan), et **assise** (vue 3/4 sur un tabouret de 0,45 m) pour `s_asseoir` et `se_lever`.
- `idle` : images 0 / 0,8 / 1,6 / 2,4 / 3,2 s
- `marche` : 8 images réparties sur le cycle (0 à T)
- `s_asseoir` : 0 / 0,4 / 0,8 / 1,2 / 1,6 s ; `se_lever` : 0 / 0,33 / 0,7 / 1,07 / 1,4 s

**Regardées une par une (les 28)** : tenue de l'accessoire (canne, ombrelle, parasol, carton, bouquet) sans lâcher ni traverser le corps, pieds au sol aux appuis (talon/pointe), pas de patinage apparent, boucle propre (dernière image = première), continuité `idle → s_asseoir → se_lever → idle`, jupe qui ne s'ouvre pas et ne laisse pas passer les jambes, plis coude/genou propres, chapeau qui suit la tête.

**Défauts trouvés sur les feuilles et corrigés** (avant de re-rendre) :
- Séraphine, Toinette : la jambe qui passait à travers le devant de la robe / du tablier en marchant → suivi de la jupe renforcé sur les genoux (`jupe_av`, `jupe_g`, `jupe_d`), rendu à nouveau propre.
- Clémence : la main libre entrait dans le drapé → bras libre écarté (`out`), plus de contact ; Hortense : main dans le volant de la crinoline à l'arrêt → écartement au repos.
- Les 4 hommes : coudes trop écartés et mains trop en arrière sur `s_asseoir`/`se_lever` → pose des mains sur les genoux/cuisses revue.
- Victor : il faisait plus grand que 12 ans (torse, visage, écharpe) → morphologie enfant (menton, joues, mâchoire, nez, yeux, cou, vêtements) ; il passe maintenant pour un gamin de 12 ans.
- Gustave : manches rigides et tablier trop long → manches retroussées au coude avec avant-bras visibles, tablier plus souple et plus court (il suit les cuisses).
- Clémence : drapé revu (pan arrière plus ample + nouveau pan avant crème) ; Louise : rubans du bonnet refaits (ils pendent derrière les oreilles) ; tous : le « cornet » au niveau du cou a été supprimé.

## Tests d'import

- **Godot 4.5.1 headless** (version stable disponible ici ; la 4.8 n'était pas disponible) : dossier de projet temporaire **hors du dépôt du jeu**, `--headless --import` puis chargement des 10 GLB : 10/10 chargés, `AnimationPlayer` avec `idle` (4,00 s, boucle), `marche` (boucle), `s_asseoir`, `se_lever` (hommes) ; `Skeleton3D` 33 ou 38 os ; `MeshInstance3D` skinné. Aucune erreur d'import (hors message système sans rapport : police fontconfig absente du serveur).
- Vérifié aussi dans le GLB : magie `glTF`, 1 peau, animations nommées, matériaux PBR (couleur de base unie).

## Limites honnêtes

- **Rendu** : les feuilles de contrôle sont rendues dans Blender (Cycles) avec les matériaux procéduraux d'origine (tissus, cheveux, métal). Dans le GLB il n'y a **pas de textures** : matériaux PBR à couleur unie (couleur de base, rugosité, métal) → en jeu le rendu sera plus plat, surtout de près.
- **Maillage** : le maillage de la phase 1 a été décimé pour tenir ~40–47 k triangles ; les détails fins sont simplifiés. Pas de LOD.
- **Rig** : 1 seul os par doigt (pas de phalanges) ; pas d'os de visage, pas de clignements d'yeux, pas de blendshapes ; la tête tourne d'un bloc.
- **Jupe** : animée par 5 os (pas de simulation de tissu) ; le bas de robe peut encore frôler une jambe sur un pas très ample ; la jupe ne réagit pas au vent.
- **Marche en place** : la vitesse à appliquer est indiquée par personnage ; toute autre vitesse produite du patinage.
- **Pas de transitions fournies** (pas de clips de fondu) : c'est au jeu de fondre entre les animations.
- **`s_asseoir` / `se_lever`** : seulement pour les 4 hommes, pour une assise de 0,45 m, sans chaise ni accoudoirs ; si le siège du jeu est plus haut ou plus bas, il faudra décaler le bassin.
- **Pas testé dans le jeu** : rien n'a été intégré ni lancé dans `mirror-shine-game` ; le test Godot local s'arrête au chargement des scènes et à la lecture des animations (pas de rendu à l'écran sous Godot).
