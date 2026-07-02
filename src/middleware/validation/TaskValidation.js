import { body, param } from "express-validator";

// 🔹 Pour POST & PUT/PATCH (création et modification)
export const validateTask = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Le nom de la tâche est requis")
    .bail()
    .isLength({ min: 3 })
    .withMessage("Le nom doit contenir au moins 3 caractères"),

  body("category_id")
    .notEmpty()
    .withMessage("L'ID de la catégorie est requis")
    .bail()
    .isInt({ gt: 0 })
    .withMessage("L'ID de la catégorie doit être un nombre entier positif"),

  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Le statut de la tâche doit être un booléen (true/false)"),
];

// 🔹 Pour DELETE et GET (Validation de l'ID dans l'URL)
export const validateTaskId = [
  param("id")
    .notEmpty()
    .withMessage("L'ID de la tâche est requis")
    .bail()
    .isInt({ gt: 0 })
    .withMessage("L'ID doit être un nombre entier positif"),
];
