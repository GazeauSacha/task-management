import { body } from "express-validator";

export const userValidationRules = () => {
  return [
    body("username")
      .notEmpty()
      .withMessage("Le nom d'utilisateur est requis.")
      .bail()
      .isLength({ min: 3 })
      .withMessage(
        "Le nom d'utilisateur doit comporter au moins 3 caractères."
      ),
    body("password")
      .notEmpty()
      .withMessage("Le mot de passe est requis.")
      .bail()
      .isLength({ min: 6 })
      .withMessage("Le mot de passe doit comporter au moins 6 caractères."),
    body("email")
      .notEmpty()
      .bail()
      .isEmail()
      .withMessage("L'adresse e-mail est invalide."),
  ];
};
