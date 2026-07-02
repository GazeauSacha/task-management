import TaskItem from "../models/Task.js";
import NavigationItem from "../models/NavigationItem.js";
import CategorieItem from "../models/Categorie.js";
import UserItem from "../models/User.js";

// Route for the homepage

export const home = async (req, res) => {
  try {
    const menuItems = await NavigationItem.query();
    const categories = await CategorieItem.query();
    const tasks = await TaskItem.query().withGraphFetched("category");

    res.render("pages/home", {
      menuItems,
      categories,
      tasks,
    });
  } catch (error) {
    console.error("Erreur lors du chargement de la page d'accueil :", error);
    res.status(500).render("errors/500", {
      layout: "layouts/error",
      message: "Erreur lors du chargement de la page d'accueil.",
    });
  }
};

// Route for the login page
export const login = async (req, res) => {
  try {
    const menuItems = await NavigationItem.query();
    res.render("pages/login", {
      menuItems,
      UserItem,
    });
  } catch (error) {
    console.error("Error loading login page:", error);
    res.status(500).render("errors/500", {
      layout: "layouts/error",
      message: "Error loading the login page.",
    });
  }
};
