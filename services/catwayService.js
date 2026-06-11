/**
 * @file Service Catway
 * @author Mialy Rabarison
 */

// Importation du modèle Catway
const Catway = require("../models/Catway");

/**
 * Crée un nouveau catway.
 * @param {Object} catwayData Données du catway.
 * @returns {Promise<Object>} Catway créé.
 */
const createCatway = async (catwayData) => {
    return await Catway.create(catwayData);
};

/**
 * Récupère tous les catways.
 * @returns {Promise<Array>} Liste des catways.
 */
const getAllCatways = async () => {
    return await Catway.find();
};

/**
 * Récupère un catway par son identifiant.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const getCatwayById = async (id) => {
    return await Catway.findById(id);
};

/**
 * Remplace complètement un catway.
 * @param {String} id Identifiant MongoDB.
 * @param {Object} catwayData Données du catway.
 * @returns {Promise<Object>}
 */
const updateCatway = async (id, catwayData) => {
    return await Catway.findByIdAndUpdate(id, catwayData, {
        new: true,
        runValidators: true
    });
};

/**
 * Modifie partiellement un catway.
 * @param {String} id Identifiant MongoDB.
 * @param {Object} catwayData Données à modifier.
 * @returns {Promise<Object>}
 */
const patchCatway = async (id, catwayData) => {
    return await Catway.findByIdAndUpdate(id, catwayData, {
        new: true,
        runValidators: true
    });
};

/**
 * Supprime un catway.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const deleteCatway = async (id) => {
    return await Catway.findByIdAndDelete(id);
};

// Exportation des fonctions du service
module.exports = {
    createCatway,
    getAllCatways,
    getCatwayById,
    updateCatway,
    patchCatway,
    deleteCatway
};