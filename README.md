# CampusEvents

Mini-projet du module Cloud Computing
Master 2 Systèmes Embarqués - Faculté des Sciences d'Agadir

## Présentation

CampusEvents est un portail web de consultation des événements
universitaires. Le projet permet également de mettre en place
une chaîne CI/CD pour automatiser les tests et le déploiement
d'un site statique sur Azure.

Les événements utilisés sont des données de démonstration.

## Fonctionnalités

- Affichage des événements depuis un fichier JSON.
- Recherche par mot-clé avec ou sans accents.
- Filtrage par catégorie.
- Tri par date et par titre.
- Consultation des détails.
- Export des événements au format ICS.
- Interface adaptée aux ordinateurs et aux mobiles.

## Architecture

Navigateur -> HTML / CSS / JavaScript -> JSON

GitHub -> GitHub Actions -> Tests Jest -> Azure Static Web Apps

Le déploiement est conditionné par la réussite des tests.
Les pull requests permettent de prévisualiser les modifications
avant leur intégration dans la branche main.

## Technologies

- HTML, CSS et JavaScript
- JSON
- Node.js et Jest
- Git et GitHub
- GitHub Actions
- Azure Static Web Apps

## Répartition du travail

| Membre | Contribution |
|---|---|
| Oualid | Infrastructure Azure, CI/CD et intégration finale |
| Salma | Interface web et premiers tests |
| Mohamed | Gestion des événements, JavaScript et JSON |
| Imane | Tests automatisés, validation et corrections |

## Exécution locale

Installer les dépendances :

    npm ci

Exécuter les tests :

    npm test

Lancer le portail :

    npx http-server public -a 127.0.0.1 -p 8090 -c-1

Ouvrir http://127.0.0.1:8090 dans le navigateur.

## Résultats des tests

| Fichier | Tests réussis |
|---|---:|
| events.test.js | 10 |
| validation.test.js | 7 |
| filters.test.js | 3 |
| calendar.test.js | 5 |
| Total | 25/25 |

Validation locale du 14 décembre 2026 : 4 suites réussies,
25 tests réussis et aucun test en échec.

## Documentation

- [Architecture](docs/architecture.md)
- [Rapport de tests](docs/test.md)
- [Capture PASS](docs/screenshots/PASS.PNG)
- [Capture FAIL](docs/screenshots/FAIL.PNG)

## État du déploiement

La prévisualisation Azure a été validée par GitHub Actions
dans la pull request #4.

Le déploiement final sur main reste à valider.
