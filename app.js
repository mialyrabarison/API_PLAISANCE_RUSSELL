// Importation du framework Express
const express = require("express");

// Création de l'application Express
const app = express();

// Importation de cookie-parser
const cookieParser = require("cookie-parser");

// Chargement des variables du fichier .env
require("dotenv").config();

// Importation des routes d'authentification
const authRoutes = require("./routes/authRoutes");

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

// Middleware cookie-parser
app.use(cookieParser());

// Page d'accueil
app.get("/", (req, res) => {

    res.render("index");

});

// Page tableau de bord
app.get("/dashboard", (req, res) => {

    res.render("dashboard");

});

// Page documentation
app.get("/docs", (req, res) => {

    res.render("docs");

});

// Page liste des catways
app.get("/catways-page", async (req, res) => {

    try {

        const catways = await Catway.find();

        res.render("catways", { catways });

    } catch (error) {

        res.status(500).send("Erreur lors de l'affichage des catways");

    }

});

// Page détail d'un catway
app.get("/catway/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const catway = await Catway.findById(id);

        res.render("catway", { catway });

    } catch (error) {

        res.status(500).send("Erreur lors de l'affichage du détail du catway");

    }

});

// Page liste des réservations
app.get("/reservations-page", async (req, res) => {

    try {

        const reservations = await Reservation.find();

        res.render("reservations", { reservations });

    } catch (error) {

        res.status(500).send("Erreur lors de l'affichage des réservations");

    }

});

// Page détail d'une réservation
app.get("/reservation/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const reservation = await Reservation.findById(id);

        res.render("reservation", { reservation });

    } catch (error) {

        res.status(500).send("Erreur lors de l'affichage du détail de la réservation");

    }

});




// =========================
// CORECTION FORMULAIRES DASHBOARD
// =========================

// Création utilisateur
app.post("/users-form", async (req, res) => {

    try {

        const userService = require("./services/userService");

        await userService.createUser(req.body);

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Modification utilisateur
app.post("/users/update", async (req, res) => {

    try {

        const userService = require("./services/userService");

        await userService.updateUser(
            req.body.id,
            {
                name: req.body.name,
                email: req.body.email
            }
        );

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Suppression utilisateur
app.post("/users/delete", async (req, res) => {

    try {

        const userService = require("./services/userService");

        await userService.deleteUser(req.body.id);

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Modification état catway
app.post("/catways/update-state", async (req, res) => {

    try {

        const catwayService = require("./services/catwayService");

        await catwayService.patchCatway(
            req.body.id,
            {
                catwayState: req.body.catwayState
            }
        );

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Suppression catway
app.post("/catways/delete", async (req, res) => {

    try {

        const catwayService = require("./services/catwayService");

        await catwayService.deleteCatway(req.body.id);

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Création réservation
app.post("/reservations", async (req, res) => {

    try {

        const reservationService = require("./services/reservationService");

        const catway = await Catway.findOne({
            catwayNumber: Number(req.body.catwayNumber)
        });

        if (!catway) {

            return res.status(404).send("Catway introuvable");

        }

     

        await reservationService.createReservation(req.body);


        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// Suppression réservation
app.post("/reservations/delete", async (req, res) => {

    try {

        const reservationService = require("./services/reservationService");

        await reservationService.deleteReservation(
            req.body.id
        );

        res.redirect("/dashboard");

    } catch (error) {

        res.status(500).send(error.message);

    }

});

// =========================
//  FIN CORECTION FORMULAIRES DASHBOARD







// Utilisation des routes d'authentification
app.use("/", authRoutes);

// Utilisation des routes Catway
app.use("/catways", catwayRoutes);

// Utilisation des routes Reservation
app.use("/", reservationRoutes);

// Utilisation des routes User
app.use("/users", userRoutes);

// Export de l'application
module.exports = app;