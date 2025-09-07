// DOM elements
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const empty = document.getElementById('empty');

// Load todos from localStorage or start empty
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Save to localStorage helper
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Render function: draws the list
function renderTodos() {
  list.innerHTML = '';
  if (todos.length === 0) {
    empty.style.display = 'block';
    return;
  } else {
    empty.style.display = 'none';
  }

  todos.forEach((todo, idx) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    li.innerHTML = `
      <span class="text">${escapeHtml(todo.text)}</span>
      <div class="actions">
        <button class="toggle" data-index="${idx}">${todo.done ? 'Undo' : 'Done'}</button>
        <button class="delete" data-index="${idx}">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// Add a new todo
function addTodo(text) {
  todos.push({ text, done: false });
  saveTodos();
  renderTodos();
}

// Toggle done / delete via event delegation
list.addEventListener('click', (e) => {
  const idx = e.target.dataset.index;
  if (!idx) return;

  if (e.target.classList.contains('toggle')) {
    todos[idx].done = !todos[idx].done;
    saveTodos();
    renderTodos();
  } else if (e.target.classList.contains('delete')) {
    todos.splice(idx, 1);
    saveTodos();
    renderTodos();
  }
});

// Submit form
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = input.value.trim();
  if (!val) return;
  addTodo(val);
  input.value = '';
  input.focus();
});

// basic HTML-escape to avoid injection when rendering user text
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Initial render on page load
renderTodos();