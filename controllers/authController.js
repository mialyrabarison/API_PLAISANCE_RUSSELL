// Importation du module JWT
const jwt = require("jsonwebtoken");

// Importation du service User
const userService = require("../services/userService");

// Contrôleur de connexion utilisateur
const login = async (req, res) => {
  try {
    // Récupération de l'email et du mot de passe
    const { email, password } = req.body;

    // Recherche de l'utilisateur par email
    const user = await userService.getUserByEmail(email);

    // Vérification de l'existence de l'utilisateur
    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    // Vérification du mot de passe
    if (user.password !== password) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect",
      });
    }

    // Création du token JWT
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "24h",
      },
    );

    // Enregistrement du token dans un cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Redirection vers le tableau de bord
    res.redirect("/dashboard");
  } catch (error) {
    // Gestion des erreurs serveur
    res.status(500).json({
      message: error.message,
    });
  }
};

// Exportation du contrôleur
module.exports = {
  login,
};
