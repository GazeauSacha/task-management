/**
 * task API Controller
 */
import Task from "../../models/Task.js";
import { validationResult } from "express-validator";
/**
 * Get a single task
 */
export const getTask = async (req, res, next) => {
  const id = req.params.id;

  const task = await Task.query().findById(id);
  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }
  res.json(task);
};

/**
 * Get all tasks
 */
export const getTasks = async (req, res, next) => {
  const { category } = req.query; // Récupérer category_id depuis l'URL

  try {
    let query = Task.query().select("*").orderBy("category_id", "asc");

    if (category) {
      query = query.where("category_id", category);
    }

    const tasks = await query;
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Create a new task
 */
export const createTask = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("Validation Errors:", errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  const { name, category_id } = req.body;

  const task = await Task.query().insert({
    name,
    category_id,
    completed: false,
  });

  res.status(201).json({ message: "Task created", task });
};

/**
 * Update an task
 */
export const putTask = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("Validation Errors:", errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  const id = req.params.id;
  const body = req.body;

  if (!id) {
    return res.status(400).json({ message: "Task ID is missing" });
  }

  if (!body.completed && body.completed !== false && body.completed !== true) {
    return res
      .status(400)
      .json({ message: "'completed' field must be a boolean" });
  }

  try {
    const task = await Task.query().patchAndFetchById(id, body);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task updated", task });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Delete an task
 */
export const deleteTask = async (req, res, next) => {
  const id = req.params.id;

  const deleteTodo = await Task.query().deleteById(id);

  if (deleteTodo === 0) {
    res.status(404).json({ message: "Task not found" });
    return;
  }
  res.json({ message: "Task deleted" });
};
