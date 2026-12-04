# Auteur et référencement — Module 06

Le dossier 05-AUTEUR-LN-IA reprend la carte auteur de S17 du Module 05 : biographie, photo, logo et coordonnées. Les sources originales restent inchangées ; la page locale est adaptée avec un retour au module.
Les pages actives intègrent une carte auteur statique au pied de page, un lien rel=author, la balise meta author et un graphe JSON-LD Person/WebPage. La carte dédiée utilise ProfilePage avec mainEntity. Le nom, les rôles et les liens proviennent des documents source ; aucune qualification nouvelle n’est attribuée.

Les ressources du projet-support incluent leur copie auteur synchronisée pour conserver un build indépendant. Le studio de messages conserve son noindex : cet outil de rédaction n’est pas une page à référencer.
Les références d’été, rapports techniques, sauvegardes et anciens builds ne sont pas modifiés.

## Mise à jour

Modifier assets/data/auteur-ln-ia.json pour l’identité et site-seo.json pour l’adresse HTTPS réellement publiée du module. Puis, depuis ATELIERS-MODULE-06 :

python tools/auteur_module06.py

La commande applique les pieds de page et métadonnées aux sources actives. La régénération S21–S24 réapplique aussi l’intégration auteur. Pour reconstruire ensuite l’application : node tools/build.mjs depuis projet-support.
Sans URL publique définie, aucune adresse canonique du Module 06 ni sitemap public n’est inventé. L’identifiant Person reprend le site auteur officiel fourni dans la source. Après renseignement de publicUrl, les pages du module reçoivent les URL canoniques et sitemap.xml est généré ; les copies d’application suivent la même base.
Les éventuelles adresses canoniques déjà présentes ne sont pas réécrites automatiquement : relire la configuration de publication avant diffusion.

## Sources de référence SEO

https://schema.org/Person
https://developers.google.com/search/docs/appearance/structured-data/profile-page

Les tests locaux vérifient l’intégration et le JSON-LD ; le contrôle d’indexation et les résultats enrichis nécessitent la vraie URL publique. Aucune publication n’est déclenchée par cette préparation.
