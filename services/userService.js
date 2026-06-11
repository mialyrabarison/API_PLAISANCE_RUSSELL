/**
 * @file Service utilisateur
 * @author Mialy Rabarison
 */

// Importation du modèle User
const User = require("../models/User");

/**
 * Crée un nouvel utilisateur.
 * @param {Object} userData Données de l'utilisateur.
 * @returns {Promise<Object>} Utilisateur créé.
 */
const createUser = async (userData) => {
    return await User.create(userData);
};

/**
 * Récupère tous les utilisateurs.
 * @returns {Promise<Array>} Liste des utilisateurs.
 */
const getAllUsers = async () => {
    return await User.find();
};

/**
 * Récupère un utilisateur par son identifiant.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const getUserById = async (id) => {
    return await User.findById(id);
};

/**
 * Récupère un utilisateur par son email.
 * @param {String} email Adresse email.
 * @returns {Promise<Object>}
 */
const getUserByEmail = async (email) => {
    return await User.findOne({ email });
};

/**
 * Supprime un utilisateur.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};

// Exportation des fonctions du service
module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    getUserByEmail,
    deleteUser
};