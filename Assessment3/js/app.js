// ------------------------------
// Todo App (Vanilla JS)
// Features: add/edit/delete/complete + filters + localStorage + validation
// Event Delegation used on todoList
// ------------------------------

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const errorMsg = document.getElementById("errorMsg");
const clearAllBtn = document.getElementById("clearAllBtn");
const countText = document.getElementById("countText");
const emptyState = document.getElementById("emptyState");

const filterButtons = document.querySelector(".filters");

const STORAGE_KEY = "todos_assessment3_v1";

let todos = [];
let activeFilter = "all";

// ---------- Helpers ----------
const saveTodos = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const loadTodos = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    todos = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(todos)) todos = [];
  } catch {
    todos = [];
  }
};

const uid = () => `${Date.now()}_${Math.random().toString(16).slice(2)}`;

const formatTime = (ts) => {
  const d = new Date(ts);
  return d.toLocaleString(undefined, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
};

const showError = (msg) => {
  errorMsg.textContent = msg;
};

const clearError = () => {
  errorMsg.textContent = "";
};

const getVisibleTodos = () => {
  if (activeFilter === "completed") return todos.filter((t) => t.completed);
  if (activeFilter === "pending") return todos.filter((t) => !t.completed);
  return todos;
};

// ---------- Render ----------
const render = () => {
  const visible = getVisibleTodos();

  todoList.innerHTML = "";

  // Empty state
  if (todos.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  // Count text
  const done = todos.filter((t) => t.completed).length;
  countText.textContent = `${todos.length} tasks • ${done} completed`;

  // Render list items
  visible.forEach((t) => {
    const li = document.createElement("li");
    li.className = `item ${t.completed ? "completed" : ""}`;
    li.dataset.id = t.id;

    li.innerHTML = `
      <button class="check ${t.completed ? "on" : ""}" data-action="toggle" aria-label="toggle"></button>

      <div class="text">
        <div class="title">${escapeHtml(t.text)}</div>
        <div class="meta">${t.completed ? "Completed" : "Pending"} • ${formatTime(t.createdAt)}</div>
      </div>

      <div class="actions">
        <button class="icon-btn" data-action="edit" title="Edit">✎</button>
        <button class="icon-btn danger" data-action="delete" title="Delete">🗑</button>
      </div>
    `;

    todoList.appendChild(li);
  });
};

// Prevent XSS in DOM insertion
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ---------- Actions ----------
const addTodo = (text) => {
  const trimmed = text.trim();
  if (!trimmed) {
    showError("Please enter a task (cannot be empty).");
    return;
  }
  clearError();

  todos.unshift({
    id: uid(),
    text: trimmed,
    completed: false,
    createdAt: Date.now(),
  });

  saveTodos();
  todoInput.value = "";
  render();
};

const deleteTodo = (id) => {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
};

const toggleTodo = (id) => {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTodos();
  render();
};

const editTodo = (id) => {
  const target = todos.find((t) => t.id === id);
  if (!target) return;

  const newText = prompt("Edit your task:", target.text);
  if (newText === null) return; // user cancelled

  const trimmed = newText.trim();
  if (!trimmed) {
    showError("Task cannot be empty after editing.");
    return;
  }

  clearError();
  todos = todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t));
  saveTodos();
  render();
};

// ---------- Events ----------

// Add todo (submit event)
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(todoInput.value);
});

// Event Delegation (click bubbling) for toggle/edit/delete
todoList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = e.target.closest(".item");
  if (!li) return;

  const id = li.dataset.id;
  const action = btn.dataset.action;

  if (action === "toggle") toggleTodo(id);
  if (action === "delete") deleteTodo(id);
  if (action === "edit") editTodo(id);
});

// Filters (event delegation)
filterButtons.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;

  activeFilter = btn.dataset.filter;

  document.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  render();
});

// Clear All
clearAllBtn.addEventListener("click", () => {
  if (todos.length === 0) return;
  const ok = confirm("Clear all tasks?");
  if (!ok) return;

  todos = [];
  saveTodos();
  render();
});

// ---------- Init ----------
loadTodos();
render();