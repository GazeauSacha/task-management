import * as categorie from "./categorie.js";

const $formLogin = document.getElementById("form-login");
const $formRegister = document.getElementById("form-register");
const $changeForm = document.getElementById("change-form");

function getLoginFormHtml() {
  return `
    <form id="login-form" class="login" method="POST">
            <label>
                Email
                <input type="email" name="email" required>
            </label>
            <label>
                Wachtwoord
                <input type="password" name="password" required>
            </label>
            <button type="submit" class="submit">Login</button>
        </form>

  `;
}
export function Changeforms() {
  $changeForm.addEventListener("click", () => {
    const isRegisterVisible = $formRegister.style.display !== "none";

    if (isRegisterVisible) {
      $formRegister.style.display = "none";
      $formLogin.innerHTML = getLoginFormHtml();
      $changeForm.innerHTML = "Register";
    } else {
      $formRegister.style.display = "block";
      $formLogin.innerHTML = ""; // Supprime le formulaire de login
      $changeForm.innerHTML = "Login";
    }
  });
}

export function setupRegisterForm() {
  const $registerForm = document.getElementById("register-form");

  if (!$registerForm) return;

  $registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData($registerForm);
    const userData = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        categorie.showToast(
          "Inscription réussie ! Connectez-vous maintenant.",
          "success"
        );

        // Remplace le formulaire d'inscription par le formulaire de connexion
        const $formLoginContainer = document.getElementById("form-login");
        $formLoginContainer.innerHTML = getLoginFormHtml();
        setupLoginForm(); // Réactive l'écouteur sur le login form
        $registerForm.style.display = "none"; // Cache le formulaire d'inscription
        $changeForm.innerHTML = "Register"; // Change le texte du bouton
      } else {
        categorie.showToast(
          data.message || "Erreur lors de l'inscription",
          "error"
        );
      }
    } catch (error) {
      categorie.showToast("Erreur réseau", "error");
    }
  });
}
export function setupLoginForm() {
  const $loginForm = document.getElementById("login-form");

  if (!$loginForm) return;

  $loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData($loginForm);
    const userData = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        // Redirection vers la page d'accueil après la connexion réussie
        window.location.href = "/"; // Assure-toi que ton serveur répond bien sur cette route
      } else {
        alert("Erreur de connexion"); // Affiche un message d'erreur si nécessaire
      }
    } catch (error) {
      alert("Erreur réseau");
    }
  });
}
