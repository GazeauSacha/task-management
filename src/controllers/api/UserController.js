/**
 * user API Controller
 */
import User from "../../models/User.js";
import bcrypt from "bcrypt";
/**
 * Get a single user
 */
export const getUser = async (req, res, next) => {
  const id = req.params.id;

  const user = await User.query().findById(id);
  if (!user) {
    res.status(404).json({ message: "user not found" });
    return;
  }
  res.json(user);
};

/**
 * Get all users
 */
export const getUsers = async (req, res, next) => {
  const users = await User.query().orderBy("id", "asc");
  res.json(users);
};

/**
 * Create a new user
 */
export const createUser = async (req, res) => {
  const { username, email, password, confirm_password } = req.body;

  // Vérifier si les champs sont remplis
  if (!username || !email || !password || !confirm_password) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  // Vérifier la correspondance des mots de passe
  if (password !== confirm_password) {
    return res
      .status(400)
      .json({ message: "Les mots de passe ne correspondent pas." });
  }

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.query()
      .where("email", email)
      .orWhere("username", username)
      .first();

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Cet email ou nom d'utilisateur est déjà utilisé." });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insérer l'utilisateur dans la BDD
    const newUser = await User.query().insert({
      username,
      email,
      password: hashedPassword,
    });

    res
      .status(201)
      .json({ message: "Utilisateur créé avec succès", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur lors de l'inscription." });
  }
};

/**
 * Update an user
 */
export const putUser = async (req, res, next) => {
  const body = req.body;
  const id = req.body.id;
  if (!id) {
    res.status(400).json({ message: "User ID is missing" });
    return;
  }

  const user = await User.query().patchAndFetchById(body.id, body);
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json({ message: "User updated", user });
};

/**
 * Delete an user
 */
export const deleteUser = async (req, res, next) => {
  const id = req.params.id;

  const deleteAccount = await User.query().deleteById(id);

  if (deleteAccount === 0) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json({ message: "User deleted" });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe requis." });
  }

  try {
    const user = await User.query().findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ message: "Email ou mot de passe incorrect." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Email ou mot de passe incorrect." });
    }

    req.session.user = { id: user.id, username: user.username };

    return res.status(200).send(); // Juste une réponse 200 sans message supplémentaire
  } catch (error) {
    return res.status(500).send("Erreur serveur.");
  }
};
