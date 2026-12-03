# Task Manager Docker

Application de gestion de tâches entièrement conteneurisée avec Docker. Un service d'intelligence artificielle prédit automatiquement la priorité de chaque tâche à partir de son titre.

![Aperçu de l'application](docs/screenshot.png)

## Fonctionnement

Quand un utilisateur crée une tâche :

```
Front (React) → API (Express) → Service IA (FastAPI) → API → MySQL → Front
```

1. Le front envoie le titre de la tâche à l'API.
2. L'API demande au service IA la priorité de la tâche (haute, normale ou basse).
3. L'API enregistre la tâche et sa priorité dans MySQL.
4. Le front affiche la tâche avec sa priorité.

Si le service IA ne répond pas, l'API continue de fonctionner et attribue la priorité « normale » par défaut.

## Architecture

| Service | Technologies | Rôle | Port |
| --- | --- | --- | --- |
| front | React, Vite, Nginx | Interface utilisateur | 8080 |
| api | Node.js, Express | API REST, logique métier | 3000 |
| db | MySQL 8 | Stockage des tâches | interne |
| ml | Python, FastAPI, scikit-learn | Prédiction de la priorité | interne |

Les 4 services sont orchestrés avec Docker Compose et communiquent sur un réseau privé. La base de données et le service IA ne sont pas exposés à l'extérieur.

## Routes de l'API

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/tasks` | Liste toutes les tâches |
| POST | `/tasks` | Crée une tâche (priorité prédite par l'IA) |
| PUT | `/tasks/:id` | Modifie une tâche (titre ou statut) |
| DELETE | `/tasks/:id` | Supprime une tâche |

## Le service IA

Le modèle combine deux techniques de machine learning :
- **TF-IDF** transforme le titre de la tâche en nombres.
- **Une régression logistique** apprend à associer ces nombres à une priorité.

Le modèle est entraîné au démarrage du conteneur sur un petit jeu d'exemples. Ses prédictions s'améliorent en ajoutant des exemples dans `ml/main.py`.

## Installation

Prérequis : Docker Desktop.

```bash
git clone https://github.com/xSEALVER/task-manager-docker.git
cd task-manager-docker
cp .env.example .env
docker compose up --build
```

Puis ouvrir http://localhost:8080

## Commandes utiles

| Commande | Description |
| --- | --- |
| `docker compose up -d` | Lance tous les services en arrière-plan |
| `docker compose down` | Arrête les services (les données sont conservées) |
| `docker compose down -v` | Arrête les services et supprime les données |
| `docker compose logs api` | Affiche les logs de l'API |
| `docker compose exec db mysql -u <user> -p tasks` | Ouvre la base de données |

## Ce que j'ai appris

- Écrire des Dockerfiles optimisés (ordre des couches, cache, build multi-stage)
- Orchestrer plusieurs services avec Docker Compose (réseau, variables d'environnement, ordre de démarrage, healthcheck)
- Rendre des données persistantes avec les volumes
- Sécuriser les requêtes SQL avec des requêtes préparées
- Intégrer un microservice de machine learning dans une application web
- Déboguer des conteneurs (logs, ports, connexions refusées)
- Mettre en place une intégration continue avec GitHub Actions

## Améliorations prévues

- Enrichir le jeu de données d'entraînement du modèle
- Ajouter des tests automatisés
- Appliquer cette architecture à mon projet Nutrifood

## Auteur

**Eric Miezan**, étudiant en Bachelor Développement & IA à l'IPSSI Paris
GitHub : [xSEALVER](https://github.com/xSEALVER)