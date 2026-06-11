// Importation d'Express
const express = require("express");

// Création du routeur Express
const router = express.Router();

// Importation du contrôleur Catway
const catwayController = require("../controllers/catwayController");

// Importation du middleware d'authentification
const authMiddleware = require("../middlewares/authMiddleware");

// Route pour créer un catway (protégée)
router.post("/", authMiddleware, catwayController.createCatway);

// Route pour récupérer tous les catways (protégée)
router.get("/", authMiddleware, catwayController.getAllCatways);

// Route pour récupérer un catway par son id (protégée)
router.get("/:id", authMiddleware, catwayController.getCatwayById);

// Route pour remplacer entièrement un catway (protégée)
router.put("/:id", authMiddleware, catwayController.updateCatway);

// Route pour modifier partiellement un catway (protégée)
router.patch("/:id", authMiddleware, catwayController.patchCatway);

// Route pour supprimer un catway (protégée)
router.delete("/:id", authMiddleware, catwayController.deleteCatway);

// Exportation du routeur
module.exports = router;