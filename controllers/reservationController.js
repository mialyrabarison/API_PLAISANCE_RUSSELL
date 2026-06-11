/**
 * @file Contrôleur Reservation
 * @author Mialy Rabarison
 */

// Importation du service Reservation
const reservationService = require("../services/reservationService");

/**
 * Crée une nouvelle réservation.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const createReservation = async (req, res) => {
    try {

        const reservation = await reservationService.createReservation(req.body);

        res.status(201).json(reservation);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

/**
 * Récupère toutes les réservations.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getAllReservations = async (req, res) => {
    try {

        const reservations = await reservationService.getAllReservations();

        res.status(200).json(reservations);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

/**
 * Récupère une réservation par son identifiant.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const getReservationById = async (req, res) => {
    try {

        const reservation = await reservationService.getReservationById(
            req.params.idReservation
        );

        if (!reservation) {
            return res.status(404).json({
                message: "Réservation introuvable"
            });
        }

        res.status(200).json(reservation);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

/**
 * Supprime une réservation.
 * @param {Object} req Requête HTTP.
 * @param {Object} res Réponse HTTP.
 */
const deleteReservation = async (req, res) => {
    try {

        const reservation = await reservationService.deleteReservation(
            req.params.idReservation
        );

        if (!reservation) {
            return res.status(404).json({
                message: "Réservation introuvable"
            });
        }

        res.status(200).json({
            message: "Réservation supprimée avec succès"
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

// Exportation des fonctions du contrôleur
module.exports = {
    createReservation,
    getAllReservations,
    getReservationById,
    deleteReservation
};