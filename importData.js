// Import des variables d'environnement depuis le fichier .env
require("dotenv").config();

// Import de mongoose pour se connecter à MongoDB
const mongoose = require("mongoose");

// Import de fs et path pour lire les fichiers JSON
const fs = require("fs");
const path = require("path");

// Import des modèles Mongoose
const Catway = require("./models/Catway");
const Reservation = require("./models/Reservation");

// Fonction principale d'importation des données
const importData = async () => {
  try {
    // Connexion à la base de données MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connecté");

    // Chemins vers les fichiers JSON
    const catwaysPath = path.join(__dirname, "data", "catways.json");
    const reservationsPath = path.join(__dirname, "data", "reservations.json");

    // Lecture et conversion des fichiers JSON
    const catways = JSON.parse(fs.readFileSync(catwaysPath, "utf-8"));
    const reservations = JSON.parse(fs.readFileSync(reservationsPath, "utf-8"));

    // Suppression des anciennes données pour éviter les doublons
    await Catway.deleteMany();
    await Reservation.deleteMany();

    // Insertion des nouvelles données dans MongoDB
    await Catway.insertMany(catways);
    await Reservation.insertMany(reservations);

    console.log("✅ Données importées avec succès");

    // Arrêt du script après succès
    process.exit();
  } catch (error) {
    // Affichage de l'erreur en cas de problème
    console.error("❌ Erreur import :", error.message);

    // Arrêt du script avec erreur
    process.exit(1);
  }
};

// Lancement de la fonction d'importation
importData();