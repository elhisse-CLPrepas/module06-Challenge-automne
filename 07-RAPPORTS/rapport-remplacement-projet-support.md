# Mise à jour du projet support — 2 décembre 2026

Décision : app-module-05 de l’atelier S20 d’automne est l’entrée cohérente du Module 06. Le produit conserve son identité S17–S20 ; les apprentissages S21–S24 portent sur sa copie de travail.

Source : D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-05/atelier-seance-20-ln-ia/app-module-05.
Remplacement : MODULE06-Challenge-Automne/projet-support. La source et son dépôt restent inchangés.
Sauvegarde complète : _ARCHIVES/2026-12-02-remplacement-projet-support/ancien-projet-support/ ; 57 fichiers contrôlés SHA256 après déplacement. Les pages de liaison modifiées sont sauvegardées dans pages-module06-avant-harmonisation/.

Sélection : application, données, médias, documents, supports, tests et outils ; .git, .github, dist source et secrets exclus. Les 47 dépendances manquantes dans la présentation portable S20 sont complétées depuis le dist de l’atelier parent. Le sous-dossier presentation/dist contient ces ressources indispensables ; le dist racine local est une construction neuve de cette copie.
Adaptations : bandeau de retour au Module 06, README de copie pédagogique, progression et cache isolés, manifeste, destinations de publication vides, reconstruction locale sans suppression de l’ancien dist, et 11 modèles vierges dans 06-workflows/ et 07-portfolio/.
Les preuves préremplies d’août sont archivées avec l’ancienne copie. Les rapports S20 repris restent identifiés comme références source ; ils ne constituent pas des résultats de cette recette.

Construction locale RÉUSSIE : node tools/build.mjs ; aucune publication, installation ou action Git distante. Les ressources de présentation sont conservées au build avec leurs dépendances.
Recette navigateur, liens, laboratoire, mobile et PWA : voir recette-projet-support/resultats.json. Les tests effectivement exécutés y sont distingués des limites.
Inventaire actif hors dossiers dist : 92 fichiers, 47267538 octets. Les chiffres d’inventaire sont à refaire pour le projet de chaque candidat.

Limites : lecture distante du replay et imprimés NON TESTÉS ; aucune validation pédagogique automatique. Le ZIP S21 et les dossiers atelier déjà livrés sont des instantanés distincts, non régénérés ici.
Prochaine action : ouvrir projet-support/index.html via le serveur HTTP du Module 06 puis conduire l’inventaire S21 sur cette nouvelle copie. Statut : À VALIDER par le pilote.

Contrôle de bascule : 247 fichiers (sources, dépendances embarquées et build local) vérifiés SHA256 identiques avant et après déplacement. La recette complète a été menée sur la préparation servie au même chemin HTTP /projet-support/ ; le déplacement conserve exactement ces fichiers testés. Les 57 fichiers de l’ancienne copie sont également vérifiés dans l’archive.

