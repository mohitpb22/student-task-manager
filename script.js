/* =========================================================
   Student Task Management System - Application Logic
   Features: add, edit, delete, complete tasks; pending and
   completed lists; persistence with browser localStorage.
   ========================================================= */

const STORAGE_KEY = "studentTasks";
const MAX_LENGTH = 100;

// ----- DOM references -----
const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("task-date");
const message = document.getElementById("form-message");
const pendingList = document.getElementById("pending-list");
const completedList = document.getElementById("completed-list");
const pendingEmpty = document.getElementById("pending-empty");
const completedEmpty = document.getElementById("completed-empty");
const clearCompletedBtn = document.getElementById("clear-completed");

// ----- Application state -----
let tasks = loadTasks();

// ----- localStorage helpers -----
function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn("Could not read saved tasks, starting fresh.", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ----- Validation -----
// Returns an error message, or an empty string when the text is valid.
function validateTaskText(text, ignoreId = null) {
  if (text.length === 0) return "Task cannot be empty.";
  if (text.length > MAX_LENGTH) return `Task must be ${MAX_LENGTH} characters or fewer.`;
  const duplicate = tasks.some(
    (t) => t.id !== ignoreId && t.text.toLowerCase() === text.toLowerCase()
  );
  if (duplicate) return "This task already exists.";
  return "";
}

function showMessage(text, isSuccess = false) {
  message.textContent = text;
  message.classList.toggle("ok", isSuccess);
}

// ----- CRUD operations -----
function addTask(text, dueDate) {
  tasks.push({
    id: Date.now().toString(),
    text,
    dueDate: dueDate || "",
    completed: false,
    createdAt: new Date().toISOString(),
  });
  saveTasks();
  renderTasks();
}

function updateTask(id, newText) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.text = newText;
    saveTasks();
  }
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
  }
  renderTasks();
}

// ----- Rendering -----
function formatDueDate(dueDate) {
  if (!dueDate) return { text: "No due date", overdue: false };
  const today = new Date().toISOString().slice(0, 10);
  const label = new Date(dueDate + "T00:00:00").toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: "numeric",
  });
  return { text: "Due: " + label, overdue: dueDate < today };
}

function createButton(label, className, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  btn.className = "btn btn-small " + className;
  btn.addEventListener("click", onClick);
  return btn;
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item" + (task.completed ? " completed" : "");
  li.dataset.id = task.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.title = task.completed ? "Mark as pending" : "Mark as completed";
  checkbox.setAttribute("aria-label", checkbox.title);
  checkbox.addEventListener("change", () => toggleTask(task.id));

  const body = document.createElement("div");
  body.className = "task-body";
  const text = document.createElement("div");
  text.className = "task-text";
  text.textContent = task.text; // textContent prevents HTML injection
  const meta = document.createElement("div");
  const due = formatDueDate(task.dueDate);
  meta.className = "task-meta" + (due.overdue && !task.completed ? " overdue" : "");
  meta.textContent = due.text;
  body.append(text, meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  if (!task.completed) {
    actions.append(createButton("Edit", "btn-edit", () => startEdit(li, task)));
  }
  actions.append(createButton("Delete", "btn-delete", () => deleteTask(task.id)));

  li.append(checkbox, body, actions);
  return li;
}

// Switches a task row into inline edit mode.
function startEdit(li, task) {
  const body = li.querySelector(".task-body");
  const actions = li.querySelector(".task-actions");
  const input = document.createElement("input");
  input.type = "text";
  input.className = "edit-input";
  input.value = task.text;
  input.maxLength = MAX_LENGTH;
  input.setAttribute("aria-label", "Edit task");
  body.replaceChildren(input);

  const save = () => {
    const newText = input.value.trim();
    const error = validateTaskText(newText, task.id);
    if (error) {
      showMessage(error);
      input.focus();
      return;
    }
    showMessage("Task updated.", true);
    updateTask(task.id, newText);
  };

  actions.replaceChildren(
    createButton("Save", "btn-save", save),
    createButton("Cancel", "btn-cancel", renderTasks)
  );
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") renderTasks();
  });
  input.focus();
}

function renderTasks() {
  pendingList.replaceChildren();
  completedList.replaceChildren();

  tasks.forEach((task) => {
    const item = createTaskElement(task);
    (task.completed ? completedList : pendingList).append(item);
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;
  document.getElementById("total-count").textContent = tasks.length;
  document.getElementById("pending-count").textContent = pendingCount;
  document.getElementById("completed-count").textContent = completedCount;
  pendingEmpty.classList.toggle("hidden", pendingCount > 0);
  completedEmpty.classList.toggle("hidden", completedCount > 0);
  clearCompletedBtn.classList.toggle("hidden", completedCount === 0);
}

// ----- Event listeners -----
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  const error = validateTaskText(text);
  if (error) {
    showMessage(error);
    taskInput.focus();
    return;
  }
  addTask(text, dateInput.value);
  showMessage("Task added successfully.", true);
  form.reset();
  taskInput.focus();
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  renderTasks();
});

// Initial render when the page loads
renderTasks();
