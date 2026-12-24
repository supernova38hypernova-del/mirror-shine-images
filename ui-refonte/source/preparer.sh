#!/usr/bin/env bash
# Prépare les ressources binaires avant la capture :
#  - les 8 polices libres (SIL OFL) depuis github.com/google/fonts ;
#  - les deux fonds 3D déjà présents dans ce dépôt d'images.
# À lancer depuis n'importe où : le script se place dans ui-refonte/source.
set -euo pipefail
cd "$(dirname "$0")"
BASE="https://raw.githubusercontent.com/google/fonts/main/ofl"
mkdir -p polices img

telecharger() { curl -fsSL --retry 3 --retry-delay 2 -o "polices/$2" "$1"; }

telecharger "$BASE/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf" PlayfairDisplay.ttf
telecharger "$BASE/playfairdisplay/PlayfairDisplay-Italic%5Bwght%5D.ttf" PlayfairDisplay-Italic.ttf
telecharger "$BASE/cinzel/Cinzel%5Bwght%5D.ttf" Cinzel.ttf
telecharger "$BASE/ebgaramond/EBGaramond%5Bwght%5D.ttf" EBGaramond.ttf
telecharger "$BASE/ebgaramond/EBGaramond-Italic%5Bwght%5D.ttf" EBGaramond-Italic.ttf
telecharger "$BASE/bodonimoda/BodoniModa%5Bopsz,wght%5D.ttf" BodoniModa.ttf
telecharger "$BASE/librebaskerville/LibreBaskerville%5Bwght%5D.ttf" LibreBaskerville.ttf
telecharger "$BASE/librebaskerville/LibreBaskerville-Italic%5Bwght%5D.ttf" LibreBaskerville-Italic.ttf

RACINE="$(cd ../.. && pwd)"
if [ -f "$RACINE/mobilier/boutique_hero.png" ]; then
  cp "$RACINE/mobilier/boutique_hero.png" img/boutique.png
fi
if [ -f "$RACINE/mobilier/grand_magasin_hero.png" ]; then
  cp "$RACINE/mobilier/grand_magasin_hero.png" img/grand-magasin.png
fi
for f in img/boutique.png img/grand-magasin.png; do
  [ -s "$f" ] || { echo "Fond manquant : $f" >&2; exit 1; }
done

echo "Ressources prêtes : 8 polices + 2 fonds."
