// Importation de mongoose pour communiquer avec MongoDB
const mongoose = require("mongoose");

// Fonction asynchrone de connexion à MongoDB
const connectDB = async () => {

    try {

        // Connexion à MongoDB Atlas avec l'URL du fichier .env
        // family: 4 force Node.js à utiliser IPv4 au lieu de IPv6
        await mongoose.connect(process.env.MONGO_URI, {
            family: 4
        });

        // Message affiché si la connexion réussit
        console.log("✅ MongoDB connecté");

    } catch (error) {

        // Message affiché si la connexion échoue
        console.error("❌ Erreur MongoDB :", error.message);

        // Arrêt du serveur si MongoDB ne se connecte pas
        process.exit(1);
    }
};

// Export de la fonction de connexion
module.exports = connectDB;