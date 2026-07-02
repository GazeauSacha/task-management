import * as category from "./categorie.js";
import * as login from "./login.js";
import * as tasks from "./tasks.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Vérifie si on est sur une page avec des catégories
  if (document.getElementById("categorie-list")) {
    const categories = await category.fetchCategories();
    if (categories.length > 0) {
      category.setupCategorieHandlers();
    } else {
      console.error("Aucune catégorie récupérée.");
    }
    category.setFirstCategoryActive();
  }

  if (document.getElementById("add-task")) {
    tasks.setupAddTaskForm();
  }

  if (
    document.getElementById("form-login") ||
    document.getElementById("form-register")
  ) {
    login.Changeforms();
  }
  if (document.getElementById("register-form")) {
    login.setupRegisterForm();
  }
  if (document.getElementById("form-login")) {
    login.setupLoginForm();
  }
});
