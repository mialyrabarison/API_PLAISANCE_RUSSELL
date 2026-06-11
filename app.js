// Importation des routes d'authentification
const authRoutes = require("./routes/authRoutes");

// Importation du framework Express
const express = require("express");

// Importation de cookie-parser
const cookieParser = require("cookie-parser");


// Chargement des variables du fichier .env
require("dotenv").config();

// Importation de cookie-parser
app.use(cookieParser());

// Importation du modèle Catway
const Catway = require("./models/Catway");

// Importation du modèle Reservation
const Reservation = require("./models/Reservation");

// Importation des routes Catway
const catwayRoutes = require("./routes/catwayRoutes");

// Importation des routes Reservation
const reservationRoutes = require("./routes/reservationRoutes");

// Importation des routes User
const userRoutes = require("./routes/userRoutes");

// Création de l'application Express
const app = express();

// Définition du moteur de vues EJS
app.set("view engine", "ejs");

// Définition du dossier contenant les vues
app.set("views", "./views");

// Définition du dossier public
app.use(express.static("public"));

// Middleware permettant de lire les données JSON envoyées dans les requêtes
app.use(express.json());

// Middleware permettant de lire les données venant d'un formulaire HTML
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());


// Page d'accueil
app.get("/", (req, res) => {

    // Affichage de la vue index.ejs
    res.render("index");

});

// Page tableau de bord
app.get("/dashboard", (req, res) => {

    // Affichage de la vue dashboard.ejs
    res.render("dashboard");

});

// Page documentation
app.get("/docs", (req, res) => {

    // Affichage de la vue docs.ejs
    res.render("docs");

});

// Page liste des catways
app.get("/catways-page", async (req, res) => {

    try {

        // Récupération de tous les catways depuis MongoDB
        const catways = await Catway.find();

        // Affichage de la vue catways.ejs
        res.render("catways", { catways });

    } catch (error) {

        // Gestion des erreurs
        res.status(500).send("Erreur lors de l'affichage des catways");

    }

});

// Page détail d'un catway
app.get("/catway/:id", async (req, res) => {

    try {

        // Récupération de l'id du catway depuis l'URL
        const id = req.params.id;

        // Recherche du catway dans MongoDB
        const catway = await Catway.findById(id);

        // Affichage de la vue catway.ejs
        res.render("catway", { catway });

    } catch (error) {

        // Gestion des erreurs
        res.status(500).send("Erreur lors de l'affichage du détail du catway");

    }

});

// Page liste des réservations
app.get("/reservations-page", async (req, res) => {

    try {

        // Récupération de toutes les réservations depuis MongoDB
        const reservations = await Reservation.find();

        // Affichage de la vue reservations.ejs
        res.render("reservations", { reservations });

    } catch (error) {

        // Gestion des erreurs
        res.status(500).send("Erreur lors de l'affichage des réservations");

    }

});

// Page détail d'une réservation
app.get("/reservation/:id", async (req, res) => {

    try {

        // Récupération de l'id de la réservation depuis l'URL
        const id = req.params.id;

        // Recherche de la réservation dans MongoDB
        const reservation = await Reservation.findById(id);

        // Affichage de la vue reservation.ejs
        res.render("reservation", { reservation });

    } catch (error) {

        // Gestion des erreurs
        res.status(500).send("Erreur lors de l'affichage du détail de la réservation");

    }

});

// Utilisation des routes d'authentification
app.use("/", authRoutes);

// Utilisation des routes Catway
app.use("/catways", catwayRoutes);

// Utilisation des routes Reservation
app.use("/", reservationRoutes);

// Utilisation des routes User
app.use("/users", userRoutes);

// Export de l'application pour pouvoir l'utiliser dans server.js
module.exports = app;