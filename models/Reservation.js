/**
 * @file Modèle Reservation
 * @author Mialy Rabarison
 */

// Importation de mongoose pour créer un modèle MongoDB
const mongoose = require("mongoose");

/**
 * Schéma représentant une réservation de catway.
 */
const reservationSchema = new mongoose.Schema({

    /**
     * Numéro du catway réservé
     */
    catwayNumber: {
        type: Number,
        required: true
    },

    /**
     * Nom du client
     */
    clientName: {
        type: String,
        required: true,
        trim: true
    },

    /**
     * Nom du bateau
     */
    boatName: {
        type: String,
        required: true,
        trim: true
    },

    /**
     * Date de début de réservation
     */
    checkIn: {
        type: Date,
        required: true
    },

    /**
     * Date de fin de réservation
     */
    checkOut: {
        type: Date,
        required: true
    }

}, {

    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true

});

// Exportation du modèle Reservation
module.exports = mongoose.model("Reservation", reservationSchema);