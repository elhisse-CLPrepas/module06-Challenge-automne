> Relance automne — S22 : Lundi 7 décembre 2026. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

 # GUIDE D’UTILISATION POUR LA SÉANCE 22

## Petit mémento candidat

**Module :** 06 — Git, GitHub et publication contrôlée
**Séance :** 22 — Pratiquer un workflow Git local avec assistance IA
**Ressource :** [Guide Git pratique LN-IA](https://elhisse-clprepas.github.io/guide-git-pratique/)
**Version :** V1 — À VALIDER

---

## 1. À quoi sert ce guide ?

Le guide est votre **carte de travail** pendant l’atelier. Il vous aide à :

- comprendre le rôle de Git, GitHub et GitHub Pages ;
- vérifier que vous travaillez dans le bon dossier ;
- exécuter les commandes dans le bon ordre ;
- demander une assistance utile à Codex ;
- contrôler chaque modification avant de la valider ;
- produire une preuve claire de votre travail.

Le guide est un support : **vous devez exécuter les actions dans votre propre projet**, et non copier le projet du formateur.

## 2. Votre parcours pendant la séance 22

Ouvrez le guide, puis avancez dans cet ordre :

1. **Comprendre** — distinguer le dossier local, Git, GitHub, GitHub Pages et Codex.
2. **Préparer** — vérifier Git, VS Code, le terminal et le dossier du projet.
3. **Pratiquer** — utiliser uniquement les commandes utiles à l’étape en cours.
4. **Contrôler** — relire les fichiers, les différences et l’état Git.
5. **Assister** — utiliser les prompts Codex sans lui abandonner la décision.
6. **Diagnostiquer** — identifier calmement la cause d’un blocage.
7. **Prouver** — consigner les commandes, résultats et contrôles réalisés.

Pour la séance 22, concentrez-vous sur les rubriques **01, 02, 03, 05, 06, 08 et 09**, ainsi que sur les étapes guidées **1 à 8**.

## 3. Les commandes essentielles

Commencez toujours par observer :

```powershell
Get-Location
Get-ChildItem -Force
git --version
git status
```

Après la modification autorisée, contrôlez avant de valider :

```powershell
git diff
git add <nom-du-fichier>
git diff --staged
git commit -m "docs: décrire clairement la modification"
git log --oneline -5
git status
```

Remplacez `<nom-du-fichier>` par le fichier réellement contrôlé. N’utilisez pas `git add .` par réflexe.

## 4. La routine à retenir

```text
OBSERVER
→ COMPRENDRE
→ MODIFIER UNE PETITE CHOSE
→ TESTER
→ CONTRÔLER LE DIFF
→ COMMITER LOCALEMENT
→ PROUVER
```

Un commit n’est pas une publication. Il enregistre une étape dans l’historique local du projet.

## 5. Limite de la séance 22

Le résultat obligatoire de la séance est un **workflow local contrôlé** :

- projet identifié ;
- modification ciblée ;
- test effectué ;
- différence relue ;
- commit local clair ;
- preuve renseignée.

Le dépôt GitHub distant, la commande `git push` et l’activation de GitHub Pages sont présentés dans le guide, mais ne sont pas obligatoires pendant cette séance sauf consigne explicite du formateur. Ils préparent la séance 23.

## 6. Quand faut-il s’arrêter ?

Arrêtez-vous et demandez un contrôle si :

- le terminal n’affiche pas le bon dossier ;
- `git status` montre des fichiers que vous ne reconnaissez pas ;
- une commande annonce une suppression ou un écrasement ;
- des données personnelles, mots de passe, jetons ou fichiers `.env` apparaissent ;
- le test échoue ;
- vous ne comprenez pas le contenu du `git diff` ;
- Git demande de résoudre un conflit.

Ne publiez jamais un secret ou une donnée personnelle.

## 7. Preuve attendue

Votre preuve de séance doit indiquer au minimum :

- le nom et le chemin du projet ;
- l’objectif de la modification ;
- les commandes exécutées ;
- le fichier modifié ;
- le test réalisé et son résultat ;
- le résumé du `git diff` ;
- l’identifiant du commit local ;
- le résultat final de `git status` ;
- les difficultés rencontrées et la solution retenue.

Vous pouvez utiliser la rubrique **09 — Prouver** du guide et sa fiche imprimable.

## 8. Utiliser Codex correctement

Demandez d’abord un diagnostic, par exemple :

```text
Analyse ce dossier sans rien modifier. Vérifie son état Git, repère les risques
et propose une seule prochaine action. Termine par un rapport clair.
```

Après une modification :

```text
Contrôle uniquement les changements réalisés. Explique le diff, vérifie les tests
et dis-moi si le commit local peut être préparé. Ne publie rien.
```

La règle LN-IA reste :

```text
L’IA propose.
Le candidat comprend et exécute.
L’humain contrôle.
La preuve valide l’apprentissage.
```

## 9. Message prêt à partager

> Séance 22 — Ouvrez le Guide Git pratique LN-IA :
> https://elhisse-clprepas.github.io/guide-git-pratique/
> Suivez les rubriques Comprendre, Préparer, Pratiquer, Contrôler, Assister, Diagnostiquer et Prouver. L’objectif est de réaliser un petit changement, de le tester, de contrôler le diff, puis de créer un commit local et sa preuve. Ne faites ni push ni publication sans consigne du formateur.

---

**À retenir :** un bon workflow Git n’est pas une suite de commandes exécutées vite ; c’est une suite d’actions comprises, contrôlées et prouvées.
