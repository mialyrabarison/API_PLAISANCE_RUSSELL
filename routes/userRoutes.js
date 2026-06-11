// Importation du middleware d'authentification
const authMiddleware = require("../middlewares/authMiddleware");
// Importation d'Express
const express = require("express");

// Création du routeur Express
const router = express.Router();

// Importation du contrôleur User
const userController = require("../controllers/userController");

// Route pour créer un utilisateur (protégée)
router.post("/", authMiddleware, userController.createUser);

// Route pour récupérer tous les utilisateurs (protégée)
router.get("/", authMiddleware, userController.getAllUsers);

// Route pour récupérer un utilisateur par son id (protégée)
router.get("/:id", authMiddleware, userController.getUserById);

// Route pour supprimer un utilisateur (protégée)
router.delete("/:id", authMiddleware, userController.deleteUser);

// Exportation du routeur
module.exports = router;