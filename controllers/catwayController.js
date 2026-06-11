/**
 * @file Contrôleur Catway
 * @author Mialy Rabarison
 */

// Importation du service Catway
const catwayService = require("../services/catwayService");

/**
 * Crée un nouveau catway.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const createCatway = async (req, res) => {
    try {
        const catway = await catwayService.createCatway(req.body);
        res.status(201).json(catway);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Récupère tous les catways.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getAllCatways = async (req, res) => {
    try {
        const catways = await catwayService.getAllCatways();
        res.status(200).json(catways);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Récupère un catway par son identifiant.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getCatwayById = async (req, res) => {
    try {
        const catway = await catwayService.getCatwayById(req.params.id);

        if (!catway) {
            return res.status(404).json({ message: "Catway introuvable" });
        }

        res.status(200).json(catway);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Remplace complètement un catway.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const updateCatway = async (req, res) => {
    try {
        const catway = await catwayService.updateCatway(req.params.id, req.body);

        if (!catway) {
            return res.status(404).json({ message: "Catway introuvable" });
        }

        res.status(200).json(catway);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Modifie partiellement un catway.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const patchCatway = async (req, res) => {
    try {
        const catway = await catwayService.patchCatway(req.params.id, req.body);

        if (!catway) {
            return res.status(404).json({ message: "Catway introuvable" });
        }

        res.status(200).json(catway);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Supprime un catway.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const deleteCatway = async (req, res) => {
    try {
        const catway = await catwayService.deleteCatway(req.params.id);

        if (!catway) {
            return res.status(404).json({ message: "Catway introuvable" });
        }

        res.status(200).json({ message: "Catway supprimé avec succès" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Exportation des fonctions du contrôleur
module.exports = {
    createCatway,
    getAllCatways,
    getCatwayById,
    updateCatway,
    patchCatway,
    deleteCatway
};