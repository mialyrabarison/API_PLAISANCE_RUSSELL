/**
 * @file Modèle utilisateur
 * @author Mialy Rabarison
 */

// Importation de mongoose pour créer un modèle MongoDB
const mongoose = require("mongoose");

/**
 * Schéma représentant un utilisateur de la capitainerie.
 */
const userSchema = new mongoose.Schema({

    /**
     * Nom de l'utilisateur
     */
    name: {
        type: String,
        required: true,
        trim: true
    },

    /**
     * Adresse email de l'utilisateur
     */
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    /**
     * Mot de passe de l'utilisateur
     */
    password: {
        type: String,
        required: true
    }

}, {

    // Ajoute automatiquement createdAt et updatedAt
    timestamps: true

});

// Exportation du modèle User
module.exports = mongoose.model("User", userSchema);