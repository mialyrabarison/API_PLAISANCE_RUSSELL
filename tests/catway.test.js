// Chargement des variables d'environnement
require("dotenv").config();

// Importation de mongoose pour gérer la connexion MongoDB pendant les tests
const mongoose = require("mongoose");

// Importation de Supertest pour tester les routes HTTP
const request = require("supertest");

// Importation de Chai pour utiliser les assertions
const { expect } = require("chai");

// Importation de l'application Express
const app = require("../app");

// Variable qui contiendra le token JWT
let token;

// Groupe de tests pour les routes Catways
describe("Tests des routes Catways", function () {

    // Augmentation du délai maximum pour laisser le temps à MongoDB de répondre
    this.timeout(20000);

    // Connexion MongoDB et récupération du token avant les tests
    before(async () => {

        // Connexion à MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        // Connexion de l'utilisateur administrateur
        const res = await request(app)
            .post("/login")
            .send({
                email: "admin@test.com",
                password: "123456"
            });

        // Récupération du token JWT
        token = res.body.token;

    });

    // Fermeture de la connexion MongoDB après les tests
    after(async () => {

        // Déconnexion de MongoDB
        await mongoose.disconnect();

    });

    // Test de la route GET /catways
    it("GET /catways - doit retourner la liste des catways", async () => {

        // Envoi d'une requête GET avec le token JWT
        const res = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code de statut HTTP
        expect(res.status).to.equal(200);

        // Vérification que la réponse est un tableau
        expect(res.body).to.be.an("array");

    });

        // Test de la route GET /catways/:id
    it("GET /catways/:id - doit retourner le détail d'un catway", async () => {

        // Récupération de la liste des catways pour obtenir un id existant
        const listRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération de l'id du premier catway
        const catwayId = listRes.body[0]._id;

        // Envoi d'une requête GET vers le détail du catway
        const res = await request(app)
            .get(`/catways/${catwayId}`)
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code de statut HTTP
        expect(res.status).to.equal(200);

        // Vérification que la réponse est un objet
        expect(res.body).to.be.an("object");

        // Vérification que le catway retourné possède le bon id
        expect(res.body._id).to.equal(catwayId);

    });
        // Test de la route POST /catways
    it("POST /catways - doit créer un nouveau catway", async () => {

        // Données du nouveau catway
        const newCatway = {
    catwayNumber: Date.now(),
    type: "short",
    catwayState: "Test Mocha"
     };

        // Envoi de la requête de création avec le token JWT
        const res = await request(app)
            .post("/catways")
            .set("Authorization", `Bearer ${token}`)
            .send(newCatway);

        // Vérification du code de statut HTTP
        expect(res.status).to.equal(201);

        // Vérification que la réponse contient un id
        expect(res.body).to.have.property("_id");

    });

        // Test de la route PATCH /catways/:id
    it("PATCH /catways/:id - doit modifier l'état d'un catway", async () => {

        // Récupération de la liste des catways
        const listRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération de l'id du premier catway
        const catwayId = listRes.body[0]._id;

        // Modification de l'état du catway
        const res = await request(app)
            .patch(`/catways/${catwayId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                catwayState: "Etat modifié par Mocha"
            });

        // Vérification du code HTTP
        expect(res.status).to.equal(200);

    });
        // Test de la route DELETE /catways/:id
    it("DELETE /catways/:id - doit supprimer un catway", async () => {

        // Création d'un catway temporaire
        const createRes = await request(app)
            .post("/catways")
            .set("Authorization", `Bearer ${token}`)
            .send({
                catwayNumber: Date.now(),
                type: "short",
                catwayState: "Catway à supprimer"
            });

        // Récupération de l'id du catway créé
        const catwayId = createRes.body._id;

        // Suppression du catway
        const res = await request(app)
            .delete(`/catways/${catwayId}`)
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code HTTP
        expect(res.status).to.equal(200);

    });
        // Test de la route GET /catways/:id/reservations
    it("GET /catways/:id/reservations - doit retourner la liste des réservations d'un catway", async () => {

        // Récupération de la liste des catways
        const catwaysRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération de l'id du premier catway
        const catwayId = catwaysRes.body[0]._id;

        // Envoi de la requête pour récupérer les réservations du catway
        const res = await request(app)
            .get(`/catways/${catwayId}/reservations`)
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code HTTP
       
        expect(res.status).to.equal(200);

        // Vérification que la réponse est un tableau
        expect(res.body).to.be.an("array");

    });
            // Test de la route GET /catways/:id/reservations/:idReservation
    it("GET /catways/:id/reservations/:idReservation - doit retourner le détail d'une réservation", async () => {

        // Récupération de la liste des catways
        const catwaysRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération d'un catway existant
        const catway = catwaysRes.body[0];

        // Création d'une réservation de test
        const createRes = await request(app)
            .post(`/catways/${catway._id}/reservations`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Test Mocha",
                boatName: "Bateau Test Mocha",
                checkIn: "2026-07-01",
                checkOut: "2026-07-05"
            });

        // Récupération de l'id de la réservation créée
        const reservationId = createRes.body._id;

        // Envoi de la requête vers le détail de la réservation
        const res = await request(app)
            .get(`/catways/${catway._id}/reservations/${reservationId}`)
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code HTTP
        expect(res.status).to.equal(200);

        // Vérification que la réponse est un objet
        expect(res.body).to.be.an("object");

    });
        // Test de la route POST /catways/:id/reservations
    it("POST /catways/:id/reservations - doit créer une réservation", async () => {

        // Récupération de la liste des catways
        const catwaysRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération d'un catway existant
        const catway = catwaysRes.body[0];

        // Envoi de la requête de création de réservation
        const res = await request(app)
            .post(`/catways/${catway._id}/reservations`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Création Mocha",
                boatName: "Bateau Création Mocha",
                checkIn: "2026-08-01",
                checkOut: "2026-08-05"
            });

        // Vérification du code HTTP
        expect(res.status).to.equal(201);

        // Vérification que la réponse contient un id
        expect(res.body).to.have.property("_id");

    });
        // Test de la route DELETE /catways/:id/reservations/:idReservation
    it("DELETE /catways/:id/reservations/:idReservation - doit supprimer une réservation", async () => {

        // Récupération de la liste des catways
        const catwaysRes = await request(app)
            .get("/catways")
            .set("Authorization", `Bearer ${token}`);

        // Récupération d'un catway existant
        const catway = catwaysRes.body[0];

        // Création d'une réservation temporaire
        const createRes = await request(app)
            .post(`/catways/${catway._id}/reservations`)
            .set("Authorization", `Bearer ${token}`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Suppression Mocha",
                boatName: "Bateau Suppression Mocha",
                checkIn: "2026-09-01",
                checkOut: "2026-09-05"
            });

        // Récupération de l'id de la réservation créée
        const reservationId = createRes.body._id;

        // Suppression de la réservation
        const res = await request(app)
            .delete(`/catways/${catway._id}/reservations/${reservationId}`)
            .set("Authorization", `Bearer ${token}`);

        // Vérification du code HTTP
        expect(res.status).to.equal(200);

    });
});