API Port de Plaisance Russell
Description

Cette application a été développée dans le cadre de la formation DWWM.

L'objectif est de créer une API REST privée permettant à la capitainerie du Port de Plaisance Russell de gérer :

Les utilisateurs
Les catways
Les réservations

L'application utilise Node.js, Express et MongoDB.

Technologies utilisées
Node.js
Express.js
MongoDB Atlas
Mongoose
JWT (JSON Web Token)
EJS
JSDoc
Mocha
Chai
Git / GitHub
Installation

Cloner le projet :

git clone URL_DU_REPOSITORY

Entrer dans le dossier :

cd API_PLAISANCE_RUSSELL

Installer les dépendances :

npm install
Configuration

Créer un fichier .env contenant :

PORT=3000
MONGO_URI=votre_chaine_de_connexion_mongodb
JWT_SECRET=votre_secret_jwt
Lancement de l'application

Mode production :

npm start

Mode développement :

npm run dev
Authentification

L'application utilise JWT pour sécuriser les routes privées.

L'utilisateur doit se connecter depuis la page d'accueil afin d'accéder au tableau de bord.

Compte de démonstration

Pour tester l'application :

Email : admin@test.com

Mot de passe : 123456

Si l'utilisateur n'existe pas encore dans la base de données, exécuter :

node createAdmin.js
Documentation

Documentation API :

http://localhost:3000/docs

Documentation JSDoc :

docs/index.html

Génération de la documentation :

npm run docs
Tests

Lancer les tests :

npm test
Routes principales
Catways
GET /catways
GET /catways/
POST /catways
PUT /catways/
PATCH /catways/
DELETE /catways/
Réservations
GET /catways//reservations
GET /catways//reservations/
POST /catways//reservations
DELETE /catways//reservations/
Utilisateurs
POST /users
GET /users
GET /users/
DELETE /users/
Auteur

Projet réalisé par Mialy Rabarison dans le cadre de la formation