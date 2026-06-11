// Importation de l'application Express créée dans app.js
const app = require("./app");

// Chargement des variables du fichier .env
require("dotenv").config();

// Importation de la fonction de connexion MongoDB
const connectDB = require("./config/db");

// Récupération du port depuis le fichier .env
const PORT = process.env.PORT || 3000;

// Connexion à MongoDB
connectDB();

// Démarrage du serveur Express
app.listen(PORT, () => {

    // Message affiché dans le terminal lorsque le serveur démarre
    console.log(`🚀 Serveur démarré sur le port ${PORT}`);

});