// Importation du middleware d'authentification
const authMiddleware = require("../middlewares/authMiddleware");
// Importation d'Express
const express = require("express");

// Création du routeur Express
const router = express.Router();

// Importation du contrôleur Reservation
const reservationController = require("../controllers/reservationController");


// Route pour créer une réservation pour un catway précis (protégée)
router.post(
    "/catways/:id/reservations",
    authMiddleware,
    reservationController.createReservation
);

// Route pour récupérer toutes les réservations d'un catway précis (protégée)
router.get(
    "/catways/:id/reservations",
    authMiddleware,
    reservationController.getAllReservations
);

// Route pour récupérer une réservation précise d'un catway précis (protégée)
router.get(
    "/catways/:id/reservations/:idReservation",
    authMiddleware,
    reservationController.getReservationById
);

// Route pour supprimer une réservation précise d'un catway précis (protégée)
router.delete(
    "/catways/:id/reservations/:idReservation",
    authMiddleware,
    reservationController.deleteReservation
);

// Exportation du routeur
module.exports = router;