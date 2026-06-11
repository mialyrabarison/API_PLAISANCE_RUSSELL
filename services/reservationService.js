/**
 * @file Service Reservation
 * @author Mialy Rabarison
 */

// Importation du modèle Reservation
const Reservation = require("../models/Reservation");

/**
 * Crée une nouvelle réservation.
 * @param {Object} reservationData Données de la réservation.
 * @returns {Promise<Object>} Réservation créée.
 */
const createReservation = async (reservationData) => {
    return await Reservation.create(reservationData);
};

/**
 * Récupère toutes les réservations.
 * @returns {Promise<Array>} Liste des réservations.
 */
const getAllReservations = async () => {
    return await Reservation.find();
};

/**
 * Récupère une réservation par son identifiant.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const getReservationById = async (id) => {
    return await Reservation.findById(id);
};

/**
 * Supprime une réservation.
 * @param {String} id Identifiant MongoDB.
 * @returns {Promise<Object>}
 */
const deleteReservation = async (id) => {
    return await Reservation.findByIdAndDelete(id);
};

// Exportation des fonctions du service
module.exports = {
    createReservation,
    getAllReservations,
    getReservationById,
    deleteReservation
};