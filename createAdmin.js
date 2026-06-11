// Chargement des variables du fichier .env
require("dotenv").config();

// Importation de la fonction de connexion MongoDB
const connectDB = require("./config/db");

// Importation du modèle User
const User = require("./models/User");

// Fonction pour créer un utilisateur administrateur
const createAdmin = async () => {

    try {

        // Connexion à MongoDB
        await connectDB();

        // Création de l'utilisateur de test
        await User.create({
            name: "Admin",
            email: "admin@test.com",
            password: "123456"
        });

        // Message de confirmation
        console.log("✅ Utilisateur admin créé");

        // Arrêt propre du script
        process.exit();

    } catch (error) {

        // Affichage de l'erreur
        console.error("❌ Erreur :", error.message);

        // Arrêt du script avec erreur
        process.exit(1);

    }

};

// Lancement de la fonction
createAdmin();