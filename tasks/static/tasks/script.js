/**
 * Gestion de l’interface CRUD tâches :
 * confirmation suppression, feedback visuel toggle, formulaire d’édition inline (POST + CSRF).
 */
document.addEventListener("DOMContentLoaded", () => {
    const pageEl = document.querySelector(".page");
    const csrfToken = pageEl ? pageEl.getAttribute("data-csrf-token") || "" : "";
    const deleteForms = document.querySelectorAll(".js-delete-form");
    const completeForms = document.querySelectorAll(".js-complete-form");
    const editButtons = document.querySelectorAll(".js-edit-task");
  
    // Confirmation avant suppression
    deleteForms.forEach((form) => {
      form.addEventListener("submit", (event) => {
        const ok = window.confirm("Voulez-vous vraiment supprimer cette tâche ?");
        if (!ok) {
          event.preventDefault();
        }
      });
    });
  
    // Mise en avant visuelle lors du toggle de statut (sans empêcher l'envoi)
    completeForms.forEach((form) => {
      form.addEventListener("submit", () => {
        const row = form.closest("tr");
        if (!row) return;
        row.classList.add("task-row--pending-toggle");
      });
    });
  
    // Édition inline côté interface uniquement (pour aider à concevoir la vue)
    editButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const row = button.closest("tr");
        if (!row) return;
  
        const titleCell = row.querySelector(".task-title");
        const descCell = row.querySelector(".task-description");
        const currentTitle = titleCell ? titleCell.textContent.trim() : "";
        const currentDesc = descCell ? descCell.textContent.trim() : "";
  
        // Évite de recréer les champs si déjà en mode édition
        if (row.dataset.editing === "true") {
          return;
        }
        row.dataset.editing = "true";
  
        // Création d’un petit formulaire inline pour montrer ce qui pourrait être envoyé au backend
        const editForm = document.createElement("form");
        editForm.method = "post";
        editForm.className = "inline-edit-form";
  
        editForm.innerHTML = `
          <input type="hidden" name="csrfmiddlewaretoken" value="${csrfToken}">
          <input type="hidden" name="action" value="update">
          <input type="hidden" name="task_id" value="${row.dataset.taskId || ""}">
          <div class="inline-edit-form__fields">
            <input
              type="text"
              name="title"
              value="${currentTitle}"
              class="inline-edit-form__input"
              placeholder="Titre"
              required
            />
            <input
              type="text"
              name="description"
              value="${currentDesc === "—" ? "" : currentDesc}"
              class="inline-edit-form__input"
              placeholder="Description"
            />
          </div>
          <div class="inline-edit-form__actions">
            <button type="submit" class="btn btn--small btn--primary">Enregistrer</button>
            <button type="button" class="btn btn--small btn--ghost js-cancel-edit">Annuler</button>
          </div>
        `;
  
        const currentNextRow = row.nextElementSibling;
        if (currentNextRow && currentNextRow.classList.contains("inline-edit-row")) {
          currentNextRow.remove();
        }
  
        const editRow = document.createElement("tr");
        editRow.className = "inline-edit-row";
        const colCount = row.children.length;
        const cell = document.createElement("td");
        cell.colSpan = colCount;
        cell.appendChild(editForm);
        editRow.appendChild(cell);
  
        row.insertAdjacentElement("afterend", editRow);
  
        const cancelButton = editForm.querySelector(".js-cancel-edit");
        if (cancelButton) {
          cancelButton.addEventListener("click", () => {
            editRow.remove();
            row.dataset.editing = "false";
          });
        }
      });
    });
  
    // Petites améliorations UX sur la création
    const createForm = document.querySelector("#taskCreateForm");
    if (createForm) {
      createForm.addEventListener("submit", () => {
        createForm.classList.add("task-form--submitting");
      });
    }
  });
  
  