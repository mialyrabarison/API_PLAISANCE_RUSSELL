/**
 * @file Contrôleur utilisateur
 * @author Mialy Rabarison
 */

// Importation du service User
const userService = require("../services/userService");

/**
 * Crée un nouvel utilisateur.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const createUser = async (req, res) => {
    try {

        // Envoi des données au service
        const user = await userService.createUser(req.body);

        // Réponse HTTP en cas de création réussie
        res.status(201).json(user);

    } catch (error) {

        // Réponse HTTP en cas d'erreur serveur
        res.status(500).json({ message: error.message });

    }
};

/**
 * Récupère tous les utilisateurs.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getAllUsers = async (req, res) => {
    try {

        // Appel du service
        const users = await userService.getAllUsers();

        // Retour de la liste des utilisateurs
        res.status(200).json(users);

    } catch (error) {

        // Réponse HTTP en cas d'erreur
        res.status(500).json({ message: error.message });

    }
};

/**
 * Récupère un utilisateur par son identifiant.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getUserById = async (req, res) => {
    try {

        // Recherche de l'utilisateur
        const user = await userService.getUserById(req.params.id);

        // Vérification de l'existence
        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        // Retour de l'utilisateur
        res.status(200).json(user);

    } catch (error) {

        // Réponse HTTP en cas d'erreur
        res.status(500).json({ message: error.message });

    }
};

/**
 * Supprime un utilisateur.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const deleteUser = async (req, res) => {
    try {

        // Suppression de l'utilisateur
        const user = await userService.deleteUser(req.params.id);

        // Vérification de l'existence
        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable"
            });
        }

        // Confirmation de suppression
        res.status(200).json({
            message: "Utilisateur supprimé avec succès"
        });

    } catch (error) {

        // Réponse HTTP en cas d'erreur
        res.status(500).json({ message: error.message });

    }
};

// Exportation des fonctions du contrôleur
module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    deleteUser
};