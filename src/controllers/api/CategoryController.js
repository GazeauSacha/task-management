/**
 * categorie API Controller
 */
import Categorie from "../../models/Categorie.js";
import { validationResult } from "express-validator";
/**
 * Get a single categorie
 */
export const getCategorie = async (req, res, next) => {
  const id = req.params.id;

  const categorie = await Categorie.query().findById(id);
  if (!categorie) {
    res.status(404).json({ message: "categorie not found" });
    return;
  }
  res.json(categorie);
};

/**
 * Get all categories
 */
export const getCategories = async (req, res, next) => {
  const categories = await Categorie.query().orderBy("id", "asc");
  res.json(categories);
};

/**
 * Create a new categorie
 */
export const createCategorie = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { title } = req.body;

  const categorie = await Categorie.query().insert({ title });
  res.status(201).json({ message: "Categorie created", categorie });
};

/**
 * Update an categorie
 */
export const putCategorie = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const body = req.body;
  const id = req.body.id;
  if (!id) {
    res.status(400).json({ message: "Categorie ID is missing" });
    return;
  }

  const categorie = await Categorie.query().patchAndFetchById(body.id, body);
  if (!categorie) {
    res.status(404).json({ message: "Categorie not found" });
    return;
  }
  res.json({ message: "Categorie updated", categorie });
};

/**
 * Delete an categorie
 */
export const deleteCategorie = async (req, res, next) => {
  const id = req.params.id;

  const deleteCat = await Categorie.query().deleteById(id);

  if (deleteCat === 0) {
    res.status(404).json({ message: "Categorie not found" });
    return;
  }
  res.json({ message: "Categorie deleted" });
};
