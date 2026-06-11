/**
 * @file Modèle Catway
 * @author Mialy Rabarison
 */

// Importation de mongoose pour créer un modèle MongoDB
const mongoose = require("mongoose");

/**
 * Schéma représentant un catway du port de plaisance.
 */
const catwaySchema = new mongoose.Schema({

    /**
     * Numéro du catway
     */
    catwayNumber: {
        type: Number,
        required: true,
        unique: true
    },

    /**
     * Type du catway : long ou short
     */
    type: {
        type: String,
        required: true,
        enum: ["long", "short"]
    },

    /**
     * Description de l'état du catway
     */
    catwayState: {
        type: String,
        required: true,
        trim: true
    }

}, {

    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true

});

// Exportation du modèle Catway
module.exports = mongoose.model("Catway", catwaySchema);