// Importation du module JWT
const jwt = require("jsonwebtoken");

// Middleware pour vérifier si l'utilisateur est authentifié
const authMiddleware = (req, res, next) => {
  let token;

  // 1. Récupération du token dans le cookie
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  // 2. Sinon récupération du token dans l'en-tête Authorization
  if (!token && req.headers.authorization) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Vérification de la présence du token
  if (!token) {
    return res.status(401).json({
      message: "Accès refusé : token manquant",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Token invalide ou expiré",
    });
  }
};

module.exports = authMiddleware;