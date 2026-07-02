import express from "express";
import expressLayouts from "express-ejs-layouts";
import { PORT, VIEWS_PATH } from "./consts.js";
import * as data from "./controllers/PageController.js";
import * as API_TaskController from "./controllers/api/TaskController.js";
import * as API_CategorieController from "./controllers/api/CategoryController.js";
import * as API_UserController from "./controllers/api/UserController.js";
import * as taskValidator from "./middleware/validation/TaskValidation.js";
import * as categoryValidator from "./middleware/validation/CategoryValidation.js";
import * as userValidator from "./middleware/validation/UserValidation.js";
import transporter from "./lib/MailTransporter.js";
import session from "express-session";

const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: "monSuperSecret", // Change cette valeur par une clé secrète plus sécurisée
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // Met `true` en production avec HTTPS
  })
);

app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "layouts/main");
app.set("views", VIEWS_PATH);

// Task Routes
app.get("/api/task", API_TaskController.getTasks);
app.get(
  "/api/task/:id",
  taskValidator.validateTaskId,
  API_TaskController.getTask
);
app.post(
  "/api/task",
  taskValidator.validateTask,
  API_TaskController.createTask
);
app.put(
  "/api/task/:id",
  taskValidator.validateTask,
  API_TaskController.putTask
);
app.delete(
  "/api/task/:id",
  taskValidator.validateTaskId,
  API_TaskController.deleteTask
);

// Category Routes
app.get("/api/categorie", API_CategorieController.getCategories);
app.get(
  "/api/categorie/:id",
  categoryValidator.validateCategoryId,
  API_CategorieController.getCategorie
);
app.post(
  "/api/categorie",
  categoryValidator.validateCategory,
  API_CategorieController.createCategorie
);
app.put(
  "/api/categorie/:id",
  categoryValidator.validateCategory,
  API_CategorieController.putCategorie
);
app.delete(
  "/api/categorie/:id",
  categoryValidator.validateCategoryId,
  API_CategorieController.deleteCategorie
);

// User Routes
app.get("/api/user", API_UserController.getUsers);
app.get("/api/user/:id", API_UserController.getUser);
app.post(
  "/api/user",
  userValidator.userValidationRules(),
  API_UserController.createUser
);
app.post("/login", API_UserController.loginUser);
app.put("/api/user", API_UserController.putUser);
app.put("/api/user/:id", API_UserController.putUser);
app.delete("/api/user/:id", API_UserController.deleteUser);

app.get("/testmail", async (req, res) => {
  try {
    const mailInfo = await transporter.sendMail({
      from: "noreply@localhost.be",
      to: "foobar@example.be",
      subject: "Test mail",
      text: "This is a test mail.",
    });
    res.send(mailInfo);
  } catch (error) {
    res.send(error);
  }
});

app.use("/api/*", (req, res) => {
  res.status(404).json({ message: "API route not found." });
});

app.use((req, res, next) => {
  res.locals.currentUrl = req.path;
  next();
});

app.get("/", data.home);
app.get("/login", data.login);

app.get("*", (req, res) => {
  res.status(404).send("Page not found.");
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send("Something went wrong.");
});

app.listen(PORT, () => {
  console.log(`Application is running on http://localhost:${PORT}/.`);
});
