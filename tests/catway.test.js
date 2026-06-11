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

// Agent Supertest qui garde le cookie de connexion
const agent = request.agent(app);

// Groupe de tests pour les routes Catways
describe("Tests des routes Catways", function () {

    // Augmentation du délai maximum pour laisser le temps à MongoDB de répondre
    this.timeout(20000);

    // Connexion MongoDB et connexion utilisateur avant les tests
    before(async () => {

        // Connexion à MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        // Connexion de l'utilisateur administrateur
        const res = await agent
            .post("/login")
            .send({
                email: "admin@test.com",
                password: "123456"
            });

        // Vérification de la redirection vers le dashboard
        expect(res.status).to.equal(302);

    });

    // Fermeture de la connexion MongoDB après les tests
    after(async () => {

        // Déconnexion de MongoDB
        await mongoose.disconnect();

    });

    // Test de la route GET /catways
    it("GET /catways - doit retourner la liste des catways", async () => {

        const res = await agent
            .get("/catways");

        expect(res.status).to.equal(200);
        expect(res.body).to.be.an("array");

    });

    // Test de la route GET /catways/:id
    it("GET /catways/:id - doit retourner le détail d'un catway", async () => {

        const listRes = await agent
            .get("/catways");

        const catwayId = listRes.body[0]._id;

        const res = await agent
            .get(`/catways/${catwayId}`);

        expect(res.status).to.equal(200);
        expect(res.body).to.be.an("object");
        expect(res.body._id).to.equal(catwayId);

    });

    // Test de la route POST /catways
    it("POST /catways - doit créer un nouveau catway", async () => {

        const newCatway = {
            catwayNumber: Date.now(),
            type: "short",
            catwayState: "Test Mocha"
        };

        const res = await agent
            .post("/catways")
            .send(newCatway);

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property("_id");

    });

    // Test de la route PATCH /catways/:id
    it("PATCH /catways/:id - doit modifier l'état d'un catway", async () => {

        const listRes = await agent
            .get("/catways");

        const catwayId = listRes.body[0]._id;

        const res = await agent
            .patch(`/catways/${catwayId}`)
            .send({
                catwayState: "Etat modifié par Mocha"
            });

        expect(res.status).to.equal(200);

    });

    // Test de la route DELETE /catways/:id
    it("DELETE /catways/:id - doit supprimer un catway", async () => {

        const createRes = await agent
            .post("/catways")
            .send({
                catwayNumber: Date.now(),
                type: "short",
                catwayState: "Catway à supprimer"
            });

        const catwayId = createRes.body._id;

        const res = await agent
            .delete(`/catways/${catwayId}`);

        expect(res.status).to.equal(200);

    });

    // Test de la route GET /catways/:id/reservations
    it("GET /catways/:id/reservations - doit retourner la liste des réservations d'un catway", async () => {

        const catwaysRes = await agent
            .get("/catways");

        const catwayId = catwaysRes.body[0]._id;

        const res = await agent
            .get(`/catways/${catwayId}/reservations`);

        expect(res.status).to.equal(200);
        expect(res.body).to.be.an("array");

    });

    // Test de la route GET /catways/:id/reservations/:idReservation
    it("GET /catways/:id/reservations/:idReservation - doit retourner le détail d'une réservation", async () => {

        const catwaysRes = await agent
            .get("/catways");

        const catway = catwaysRes.body[0];

        const createRes = await agent
            .post(`/catways/${catway._id}/reservations`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Test Mocha",
                boatName: "Bateau Test Mocha",
                checkIn: "2026-07-01",
                checkOut: "2026-07-05"
            });

        const reservationId = createRes.body._id;

        const res = await agent
            .get(`/catways/${catway._id}/reservations/${reservationId}`);

        expect(res.status).to.equal(200);
        expect(res.body).to.be.an("object");

    });

    // Test de la route POST /catways/:id/reservations
    it("POST /catways/:id/reservations - doit créer une réservation", async () => {

        const catwaysRes = await agent
            .get("/catways");

        const catway = catwaysRes.body[0];

        const res = await agent
            .post(`/catways/${catway._id}/reservations`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Création Mocha",
                boatName: "Bateau Création Mocha",
                checkIn: "2026-08-01",
                checkOut: "2026-08-05"
            });

        expect(res.status).to.equal(201);
        expect(res.body).to.have.property("_id");

    });

    // Test de la route DELETE /catways/:id/reservations/:idReservation
    it("DELETE /catways/:id/reservations/:idReservation - doit supprimer une réservation", async () => {

        const catwaysRes = await agent
            .get("/catways");

        const catway = catwaysRes.body[0];

        const createRes = await agent
            .post(`/catways/${catway._id}/reservations`)
            .send({
                catwayNumber: catway.catwayNumber,
                clientName: "Client Suppression Mocha",
                boatName: "Bateau Suppression Mocha",
                checkIn: "2026-09-01",
                checkOut: "2026-09-05"
            });

        const reservationId = createRes.body._id;

        const res = await agent
            .delete(`/catways/${catway._id}/reservations/${reservationId}`);

        expect(res.status).to.equal(200);

    });

});