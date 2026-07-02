import * as categorie from "./categorie.js";

export async function loadTasks(categoryId = null) {
  const taskUrl =
    categoryId && categoryId !== "1"
      ? `/api/task?category=${categoryId}`
      : "/api/task";

  try {
    const response = await fetch(taskUrl);
    if (!response.ok) throw new Error("Error loading tasks");

    const tasks = await response.json();
    updateTaskLists(tasks);
  } catch (error) {
    categorie.showToast("Erreur lors du chargement des tâches", "error");
  }
}

async function addTask(name, categoryId) {
  try {
    const data = { name, category_id: parseInt(categoryId, 10) };
    const response = await fetch("/api/task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Erreur de validation :", errorData.errors);
      return;
    }

    const newTask = await response.json();
    renderTask(newTask.task);
  } catch (error) {
    console.error("Erreur réseau :", error.message);
  }
}

function updateTaskLists(tasks) {
  const $todoTask = document.getElementById("todo-tasks");
  const $validTask = document.getElementById("valid-tasks");

  $todoTask.innerHTML = "";
  $validTask.innerHTML = "";

  if (!tasks.length) {
    $todoTask.innerHTML = "<li>Vous n'avez rien à faire.</li>";
    return;
  }

  tasks.forEach(renderTask);
}

function renderTask(task) {
  const taskList = task.completed
    ? document.getElementById("valid-tasks")
    : document.getElementById("todo-tasks");

  const taskElement = document.createElement("li");
  taskElement.dataset.id = task.id;
  taskElement.classList.add("task");
  taskElement.innerHTML = createTaskHTML(task);

  taskElement
    .querySelector(".done-btn")
    .addEventListener("click", () =>
      toggleTaskCompletion(task.id, task.completed)
    );

  taskElement
    .querySelector(".edit-btn")
    .addEventListener("click", () => showEditTaskForm(task));

  taskList.appendChild(taskElement);
}

function createTaskHTML(task) {
  return `
    <span>${task.name}</span>
    <div class="btns">
      <button class="done-btn" data-id="${task.id}">✔</button>
      <button class="edit-btn" data-id="${task.id}">✏️</button>
      <button class="delete-btn" data-id="${task.id}">🗑️</button>
    </div>
  `;
}

async function deleteTask(taskId) {
  try {
    const response = await fetch(`/api/task/${taskId}`, {
      method: "DELETE",
    });

    if (response.ok) {
      categorie.showToast("Tâche supprimée avec succès", "success");
      return true;
    }
    return false;
  } catch (error) {
    categorie.showToast("Erreur lors de la suppression de la tâche", "error");
    return false;
  }
}

export function removeTaskElement(taskId) {
  const $taskItem = document.querySelector(`li[data-id="${taskId}"]`);
  if ($taskItem) $taskItem.remove();
}

async function toggleTaskCompletion(taskId, currentCompletedStatus) {
  try {
    const updatedStatus = !currentCompletedStatus; // Inverse l'état actuel
    const response = await fetch(`/api/task/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: updatedStatus }), // Envoyer l'état opposé
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error updating task: ${errorText}`);
    }

    categorie.showToast("Tâche mise à jour avec succès", "success");
    loadTasks(localStorage.getItem("activeCategory")); // Recharge les tâches pour mettre à jour l'affichage
  } catch (error) {
    categorie.showToast("Erreur lors de la mise à jour de la tâche", "error");
  }
}

export function showDeleteConfirmation(taskId, taskName) {
  let $confirmationPopup = document.getElementById("confirmation-popup");

  if (!$confirmationPopup) {
    categorie.showToast(
      "L'élément #confirmation-popup n'existe pas dans le DOM !",
      "error"
    );
    return;
  }

  $confirmationPopup.innerHTML = `
    <div class="form--background">
      <div class="confirm-delete">
        <p>Ben je zeker dat je <strong>${taskName}</strong> wilt verwijderen?</p>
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
      if (await deleteTask(taskId)) {
        removeTaskElement(taskId);
      }
      $confirmationPopup.innerHTML = ""; // On vide la popup après suppression
    });

  $confirmationPopup.querySelector(".no-btn").addEventListener("click", () => {
    $confirmationPopup.innerHTML = ""; // On vide la popup si l'utilisateur annule
  });
}

// Fonction pour afficher le formulaire d'édition
export function showEditTaskForm(task) {
  const $editFormContainer = document.getElementById("edit-task-form");
  const $editForm = createEditTaskForm(task);

  // Vider le contenu existant et ajouter le nouveau formulaire
  $editFormContainer.innerHTML = "";
  $editFormContainer.appendChild($editForm);

  // Ajouter un écouteur pour fermer le formulaire
  $editForm.querySelector(".close-btn").addEventListener("click", () => {
    $editFormContainer.innerHTML = ""; // Vider le contenu pour fermer le formulaire
  });

  // Ajouter un écouteur pour soumettre le formulaire
  $editForm.querySelector("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const $taskName = $editForm.querySelector("#task-name");
    const $taskCategory = $editForm.querySelector("#task-category");
    const $taskStatus = $editForm.querySelector("#task-status");

    const updatedTask = {
      id: task.id,
      name: $taskName.value.trim(),
      category_id: parseInt($taskCategory.value, 10),
      completed: $taskStatus.value === "true",
    };
    await updateTask(updatedTask);
    categorie.showToast("Tâche mise à jour avec succès", "success");
    $editFormContainer.innerHTML = ""; // Vider le contenu pour fermer le formulaire
  });
}

// Fonction pour créer le formulaire d'édition
function createEditTaskForm(task) {
  const $formContainer = document.createElement("div");
  $formContainer.classList.add("form--background");
  $formContainer.innerHTML = `
    <form class="form-categorie form--flex">
      <button type="button" class="close-btn">❌</button>
      <label>
        <input type="text" name="task-name" id="task-name" placeholder="Task Name" required value="${
          task.name
        }">
      </label>
      <label>
        <select name="task-category" id="task-category" required>
          <!-- Les options de catégorie seront ajoutées dynamiquement -->
        </select>
      </label>
      <label>
        <select name="task-status" id="task-status" required>
          <option value="false" ${
            !task.completed ? "selected" : ""
          }>Nog te doen</option>
          <option value="true" ${
            task.completed ? "selected" : ""
          }>Gedaan</option>
        </select>
      </label>
      <button type="submit" class="save-btn">Opslaan</button>
    </form>
  `;

  // Ajouter les options de catégorie
  const $taskCategory = $formContainer.querySelector("#task-category");
  categorie.fetchCategories().then((data) => {
    data.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.title;
      if (cat.id === task.category_id) option.selected = true;
      $taskCategory.appendChild(option);
    });
  });

  return $formContainer;
}

// Fonction pour mettre à jour une tâche
async function updateTask(task) {
  try {
    const response = await fetch(`/api/task/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error updating task: ${errorText}`);
    }

    categorie.showToast("Tâche mise à jour avec succès", "success");
    loadTasks(localStorage.getItem("activeCategory")); // Recharge les tâches pour mettre à jour l'affichage
  } catch (error) {
    categorie.showToast("Erreur lors de la mise à jour de la tâche", "error");
  }
}

// Fonction pour initialiser l'écouteur d'événements sur le formulaire d'ajout de tâche
export function setupAddTaskForm() {
  const $todoTask = document.getElementById("todo-tasks");
  const $validTask = document.getElementById("valid-tasks");
  const form = document.getElementById("add-task");
  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = event.target.elements["name"].value;
      const categoryId = event.target.elements["category_id"].value;

      await addTask(name, categoryId);
      event.target.reset();
    });
  } else {
    categorie.showToast(
      "Formulaire d'ajout de tâche non trouvé dans le DOM",
      "error"
    );
  }

  $todoTask.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const taskId = e.target.dataset.id;
      const taskName = e.target
        .closest("li")
        .querySelector("span")
        .textContent.trim();
      showDeleteConfirmation(taskId, taskName);
    }
  });

  $validTask.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
      const taskId = e.target.dataset.id;
      const taskName = e.target
        .closest("li")
        .querySelector("span")
        .textContent.trim();
      showDeleteConfirmation(taskId, taskName);
    }
  });
}
