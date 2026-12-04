# Guide de sécurité — Avant Git et GitHub

**Version :** V1
**Statut :** À VALIDER

## 1. Principe

```text
Avant de versionner : contrôler le dossier.
Avant de partager : contrôler l’historique.
```

## 2. Classification simple

| Niveau | Exemple | Traitement |
|---|---|---|
| Public autorisé | README, code pédagogique, données fictives | Peut être versionné après contrôle |
| Interne | brouillons, notes de travail, preuves nominatives | Dépôt privé ou exclusion selon décision |
| Confidentiel | listes réelles, contrats, données personnelles | Ne pas intégrer au dépôt pédagogique |
| Secret | token, clé, mot de passe, clé privée | Exclure. Révoquer si exposé |

## 3. Motifs à rechercher

Rechercher les chemins et catégories sans afficher les valeurs :

```text
.env
token
secret
password
api_key
private_key
*.pem
*.key
credentials
id_rsa
```

La recherche par mot ne remplace pas la relecture humaine.

## 4. Fichiers souvent exclus

```text
.env
.env.*
*.pem
*.key
node_modules/
.cache/
dist/
*.log
*.tmp
*backup*
```

Le modèle doit être adapté. Un fichier de sauvegarde utile peut être conservé hors du dépôt.

## 5. Avant un dépôt distant

```text
[ ] propriétaire du projet identifié
[ ] droit de partager confirmé
[ ] visibilité choisie
[ ] collaborateurs autorisés connus
[ ] historique local contrôlé
[ ] identité de commit autorisée
[ ] README sans donnée privée
[ ] captures nettoyées
[ ] licences et sources vérifiées
```

## 6. Dépôt privé

Un dépôt privé limite l’accès. Il ne justifie pas l’ajout de secrets ni de données inutiles. Les membres autorisés peuvent toujours consulter et copier le contenu.

## 7. Incident

Si une information sensible apparaît :

```text
ARRÊTER
NE PAS POUSSER DAVANTAGE
NE PAS COPIER LA VALEUR DANS LE RAPPORT
SIGNALER LE CHEMIN ET LE TYPE
RÉVOQUER LE SECRET SI NÉCESSAIRE
DEMANDER UNE PROCÉDURE DE TRAITEMENT
```

## 8. Preuve de sécurité

La preuve indique :

- contrôles exécutés ;
- catégories exclues ;
- résultat observé ;
- personnes ayant validé ;
- statut du dépôt ;
- limites du contrôle.
