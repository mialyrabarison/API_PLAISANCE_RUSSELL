// Importation d'Express
const express = require("express");

// Création du routeur Express
const router = express.Router();

// Importation du contrôleur d'authentification
const authController = require("../controllers/authController");

// Route de connexion utilisateur
router.post("/login", authController.login);

// Exportation du routeur
module.exports = router;