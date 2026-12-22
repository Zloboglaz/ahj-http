import {
  loadTickets,
  loadTicket,
  createTicket,
  updateTicket,
  removeTicket,
} from "./api";

const ticketsContainer = document.getElementById("tickets");
const addButton = document.getElementById("add-button");
const modalOverlay = document.getElementById("modal-overlay");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const form = document.getElementById("modal-form");
const nameField = document.getElementById("name-field");
const descriptionField = document.getElementById("description-field");
const confirmText = document.getElementById("confirm-text");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const cancelButton = document.getElementById("cancel-button");

let mode = "add";
let currentId = null;

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString("ru-RU");
}

function renderTicket(ticket) {
  const item = document.createElement("div");
  item.className = "ticket";
  item.dataset.id = ticket.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "ticket-checkbox";
  checkbox.checked = ticket.status;
  checkbox.addEventListener("change", async () => {
    await updateTicket(ticket.id, { status: checkbox.checked });
    render();
  });

  const body = document.createElement("div");
  body.className = "ticket-body";

  const name = document.createElement("div");
  name.className = "ticket-name";
  name.textContent = ticket.name;

  const description = document.createElement("div");
  description.className = "ticket-description hidden";

  body.append(name, description);
  body.addEventListener("click", async () => {
    const full = await loadTicket(ticket.id);
    description.textContent = full.description || "Нет описания";
    description.classList.toggle("hidden");
  });

  const created = document.createElement("div");
  created.className = "ticket-created";
  created.textContent = formatDate(ticket.created);

  const editButton = document.createElement("button");
  editButton.className = "ticket-button";
  editButton.type = "button";
  editButton.textContent = "✎";
  editButton.title = "Редактировать";
  editButton.addEventListener("click", () => openEditModal(ticket));

  const deleteButton = document.createElement("button");
  deleteButton.className = "ticket-button";
  deleteButton.type = "button";
  deleteButton.textContent = "✕";
  deleteButton.title = "Удалить";
  deleteButton.addEventListener("click", () => openDeleteModal(ticket));

  item.append(checkbox, body, created, editButton, deleteButton);
  return item;
}

async function render() {
  const tickets = await loadTickets();
  ticketsContainer.innerHTML = "";
  tickets.forEach((ticket) => {
    ticketsContainer.appendChild(renderTicket(ticket));
  });
}

function showModal() {
  modalOverlay.classList.remove("hidden");
  modal.classList.remove("hidden");
}

function hideModal() {
  modalOverlay.classList.add("hidden");
  modal.classList.add("hidden");
}

function openAddModal() {
  mode = "add";
  currentId = null;
  modalTitle.textContent = "Добавить тикет";
  nameField.classList.remove("hidden");
  descriptionField.classList.remove("hidden");
  confirmText.classList.add("hidden");
  nameInput.value = "";
  descriptionInput.value = "";
  showModal();
}

async function openEditModal(ticket) {
  mode = "edit";
  currentId = ticket.id;
  modalTitle.textContent = "Изменить тикет";
  nameField.classList.remove("hidden");
  descriptionField.classList.remove("hidden");
  confirmText.classList.add("hidden");
  const full = await loadTicket(ticket.id);
  nameInput.value = full.name;
  descriptionInput.value = full.description || "";
  showModal();
}

function openDeleteModal(ticket) {
  mode = "delete";
  currentId = ticket.id;
  modalTitle.textContent = "Удалить тикет";
  nameField.classList.add("hidden");
  descriptionField.classList.add("hidden");
  confirmText.classList.remove("hidden");
  showModal();
}

addButton.addEventListener("click", openAddModal);
cancelButton.addEventListener("click", hideModal);
modalOverlay.addEventListener("click", hideModal);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if ((mode === "add" || mode === "edit") && !nameInput.value.trim()) {
    return;
  }
  if (mode === "add") {
    await createTicket({
      name: nameInput.value,
      description: descriptionInput.value,
    });
  } else if (mode === "edit") {
    await updateTicket(currentId, {
      name: nameInput.value,
      description: descriptionInput.value,
    });
  } else if (mode === "delete") {
    await removeTicket(currentId);
  }
  hideModal();
  render();
});

render();
