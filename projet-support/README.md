# Projet support — entrée du Module 06

Copie de l’application app-module-05 de l’atelier S20 d’automne, préparée le 2 décembre 2026. Le produit garde son identité Module 05 et son parcours S17–S20 : il fournit la base concrète à organiser en S21, modifier avec contrôle en S22, versionner en S23 puis documenter en S24.

## Ouvrir et travailler

Depuis MODULE06-Challenge-Automne : python -m http.server 8123 --bind 127.0.0.1
Puis ouvrir http://127.0.0.1:8123/projet-support/ . Le double-clic ne suffit pas pour fetch et la PWA.
Lire 00-AVERTISSEMENT-COPIE-PEDAGOGIQUE.md. Les modèles de travail sont dans 06-workflows/ et 07-portfolio/. Ils ne contiennent aucun résultat candidat prérempli.
Les trois documents S20, les 22 vues, les PDF, les ressources et le laboratoire JSON à sept scénarios sont conservés. Les dépendances manquantes de la présentation ont été récupérées dans le dist de l’atelier S20, sans modifier sa source.

## Copie et historique

Le manifeste docs/PROVENANCE-MODULE05.json indique les sources, copies et empreintes avant adaptation. Le README source et les rapports S20 conservés dans docs/ décrivent le Module 05 ; leurs résultats historiques ne prouvent pas la validation de cette copie ni celle d’un candidat.
L’ancienne version complète de projet-support et ses preuves d’août se trouvent dans ../../_ARCHIVES/2026-12-02-remplacement-projet-support/ancien-projet-support/.
Aucun dépôt .git, workflow GitHub Actions, cache de build ou configuration secrète n’est repris. Réutiliser le dépôt réel du candidat ; ne pas initialiser de dépôt imbriqué.

## PWA et reconstruction

Cache isolé sous lnia-module06-projet-support- et progression séparée du Module 05. Après mise à jour d’une ancienne copie, fermer les onglets de cette portée puis rouvrir pour permettre l’activation du nouveau worker. Ne pas effacer les données de l’application source.
Pour reconstruire seulement cette copie : node tools/build.mjs depuis projet-support. La sortie dist est locale ; les adresses de publication sont laissées vides. La construction ne publie rien. Le dossier public choisi par deployment.json n’inclut pas les preuves candidat.
Le worker source est régénéré au build ; toute modification des fichiers applicatifs doit être suivie d’un build pour recalculer sa révision. Le rapport de recette du Module 06 distingue ce qui a été effectivement testé.
Statut : copie d’entrée du Module 06 — À VALIDER par le pilote. Aucune publication demandée.
