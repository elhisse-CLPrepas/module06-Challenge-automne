# Publication GitHub Pages du Module 06

Date : 4 décembre 2026. Mandat explicite du pilote : configurer GitHub Pages et publier le contenu du module.

Adresse : https://elhisse-clprepas.github.io/module06-Challenge-automne/

Configuration : branche main, dossier racine /. Le fichier .nojekyll désactive le traitement Jekyll. Chaque push sur main déclenche le déploiement GitHub Pages.

Préparation : adresses canoniques, métadonnées et sitemap adaptés à GitHub Pages. README actualisé. Les ressources statiques embarquées de la présentation S20 sont incluses par une exception locale au .gitignore. Les autres dist, archives-build et dépendances restent ignorés. Les documents binaires sont protégés des conversions de fins de ligne par .gitattributes.

Contrôle local : RÉUSSI, 31 pages HTML vérifiées, aucun lien local vers un fichier absent du versionnement. Ce contrôle couvre les href et src HTML et ne vaut pas vérification exhaustive des interactions JavaScript.

Quatre copies historiques incomplètes, dans continuite/ et approfondissement/ du paquet S20, sont remplacées par des pages de relais explicites vers le projet support intégré. Les sources initiales sont conservées à côté en source-historique.html.txt. La version intégrée n’est pas présentée comme identique au laboratoire autonome historique.

Sauvegardes : les fichiers de métadonnées modifiés sont conservés hors du dépôt dans ../_ARCHIVES/2026-12-04-preparation-github-pages/. Le commit initial conserve également l’état antérieur des sources déjà versionnées.

Limites : publication technique distincte de la validation pédagogique. Les anciennes preuves et références historiques gardent leur statut. Les résultats de déploiement et de contrôle public sont fournis après publication dans le compte rendu de livraison.
