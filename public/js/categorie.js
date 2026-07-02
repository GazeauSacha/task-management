import * as tasks from "./tasks.js";

// -------- API CALLS --------
export async function fetchCategories() {
  try {
    const response = await fetch("/api/categorie");
    const categories = await response.json();
    return categories;
  } catch (error) {
    showToast("Fout bij het laden van de categorieën", "error");
    return [];
  }
}

export async function addCategory(categoryName) {
  try {
    const response = await fetch("/api/categorie", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: categoryName }),
    });
    const data = await response.json();
    if (response.ok) {
      showToast("Categorie succesvol toegevoegd", "success");
      return data.categorie;
    }
    return null;
  } catch (error) {
    showToast("Netwerkfout bij het toevoegen van de categorie", "error");
    return null;
  }
}

export async function deleteCategoryFromAPI(categoryId) {
  try {
    const response = await fetch(`/api/categorie/${categoryId}`, {
      method: "DELETE",
    });
    if (response.ok) {
      showToast("Categorie succesvol verwijderd", "success");
      return true;
    }
    return false;
  } catch (error) {
    showToast("Netwerkfout bij het verwijderen van de categorie", "error");
    return false;
  }
}

// -------- DOM MANIPULATION --------
export function createCategoryElement(category) {
  const $categoryList = document.querySelector("#categorie-list");
  const $listItem = document.createElement("li");
  $listItem.classList.add("categorie-items");
  $listItem.dataset.categoryId = category.id;

  $listItem.innerHTML = `
    <button class="categorie-item" data-category-id="${
      category.id
    }" data-homepage="${category.homepage || ""}">
      ${category.title}
    </button>
    <button class="remove-categorie" data-category-id="${
      category.id
    }">🗑️</button>
  `;

  $categoryList.appendChild($listItem);
}

export function removeCategoryElement(categoryId) {
  const $categoryItem = document.querySelector(
    `li[data-category-id="${categoryId}"]`
  );
  if ($categoryItem) $categoryItem.remove();
}

export function activateFirstCategory() {
  const $firstCategoryButton = document.querySelector(".categorie-item");

  if (!$firstCategoryButton) {
    return; // NE PAS recharger de catégorie
  }

  $firstCategoryButton.classList.add("active-btn");

  // Charger seulement si une catégorie n’a pas encore été définie
  if (!localStorage.getItem("activeCategory")) {
    localStorage.setItem(
      "activeCategory",
      $firstCategoryButton.dataset.categoryId
    );
    tasks.loadTasks($firstCategoryButton.dataset.categoryId);
  }
}

export function showDeleteConfirmation(categoryId, categoryName) {
  let $confirmationPopup = document.getElementById("confirmation-popup");
  if (!$confirmationPopup) {
    $confirmationPopup = document.createElement("div");
    $confirmationPopup.id = "confirmation-popup";
    document.body.appendChild($confirmationPopup);
  }

  $confirmationPopup.innerHTML = `
    <div class="form--background">
      <div class="confirm-delete">
        <p>Ben je zeker dat je <strong>${categoryName}</strong> wilt verwijderen?</p>
        <div class="comfirm-btns">
          <button class="yes-btn">Ja</button>
          <button class="no-btn">Nee</button>
        </div>
      </div>
    </div>
  `;

  $confirmationPopup
    .querySelector(".yes-btn")
    .addEventListener("click", async () => {
      if (await deleteCategoryFromAPI(categoryId)) {
        removeCategoryElement(categoryId);
      }
      $confirmationPopup.remove();
    });

  $confirmationPopup.querySelector(".no-btn").addEventListener("click", () => {
    $confirmationPopup.remove();
  });
}

export function addCategoryEventListener() {
  document.querySelectorAll(".categorie-item").forEach((button) => {
    button.addEventListener("click", (event) => {
      document
        .querySelectorAll(".categorie-item")
        .forEach((btn) => btn.classList.remove("active-btn"));

      event.target.classList.add("active-btn");
      tasks.loadTasks(event.target.dataset.categoryId);

      localStorage.setItem("activeCategory", event.target.dataset.categoryId);
    });
  });
}

// -------- EVENT LISTENERS --------
export async function setupCategorieHandlers() {
  const $addCategoryBtn = document.getElementById("make-new-categorie");
  const $categoryList = document.getElementById("categorie-list");

  const categories = await fetchCategories();
  categories.forEach(createCategoryElement);

  activateFirstCategory();
  addCategoryEventListener();

  $addCategoryBtn.addEventListener("click", () => {
    if (document.querySelector(".form--background")) return;

    const formHTML = `
      <div class="form--background">
        <form class="form-categorie form--flex">
          <button type="button" class="close-btn">❌</button>
          <label>
            <input type="text" name="categorie" id="categorie-name" placeholder="Nieuwe categorie" required>
          </label>
          <button type="submit" class="add-btn">➕</button>
        </form>
      </div>
    `;
    $addCategoryBtn.insertAdjacentHTML("afterend", formHTML);

    const $form = document.querySelector(".form--background");
    $form
      .querySelector(".close-btn")
      .addEventListener("click", () => $form.remove());

    $form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const $categoryName = $form.querySelector("#categorie-name").value.trim();
      if (!$categoryName) {
        showToast("Voer een categorienaam in", "warning");
        return;
      }

      const newCategory = await addCategory($categoryName);
      if (newCategory) {
        createCategoryElement(newCategory);
        addCategoryEventListener();
        $form.remove();
      }
    });
  });

  $categoryList.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-categorie")) {
      const categoryId = e.target.dataset.categoryId;
      const categoryName = e.target
        .closest("li")
        .querySelector(".categorie-item")
        .textContent.trim();
      showDeleteConfirmation(categoryId, categoryName);
    }
  });
}

export function showToast(message, type) {
  const $toast = document.getElementById("toast");

  if (!$toast) {
    console.error("L'élément #toast n'existe pas dans le DOM.");
    return;
  }

  // Met à jour la classe et le contenu du toast
  $toast.className = `toast toast-${type}`;
  $toast.innerText = message;

  // Affiche le toast
  $toast.style.display = "block";
  $toast.style.opacity = "1";

  // Supprime après 2 secondes
  setTimeout(() => {
    $toast.style.opacity = "0";
    setTimeout(() => {
      $toast.style.display = "none";
    }, 300);
  }, 2000);
}

export function setFirstCategoryActive() {
  const savedCategoryId = localStorage.getItem("activeCategory") || "1";

  let $firstCategoryButton = document.querySelector(
    `.categorie-item[data-category-id="${savedCategoryId}"]`
  );

  if (!$firstCategoryButton) {
    $firstCategoryButton = document.querySelector(".categorie-item");
  }

  if ($firstCategoryButton) {
    $firstCategoryButton.classList.add("active-btn");
    tasks.loadTasks($firstCategoryButton.dataset.categoryId);
  } else {
    tasks.loadTasks(null);
  }
}
