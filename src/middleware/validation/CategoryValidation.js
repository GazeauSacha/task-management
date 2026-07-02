import { body, param } from "express-validator";

// 🔹 Validation pour POST & PUT (création et modification)
export const validateCategory = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Le titre de la catégorie est requis")
    .bail()
    .isLength({ min: 3 })
    .withMessage("Le titre doit contenir au moins 3 caractères"),
];

// 🔹 Validation pour GET et DELETE (validation de l'ID dans l'URL)
export const validateCategoryId = [
  param("id")
    .notEmpty()
    .withMessage("L'ID de la catégorie est requis")
    .bail()
    .isInt({ gt: 0 })
    .withMessage("L'ID doit être un nombre entier positif"),
];
