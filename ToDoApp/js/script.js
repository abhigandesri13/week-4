// script.js — robust To-Do with localStorage and unique IDs

const STORAGE_KEY = 'project2_todo_tasks_v1';

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');
const clearCompletedBtn = document.getElementById('clearCompleted');
const clearAllBtn = document.getElementById('clearAll');

let tasks = []; // in-memory array of {id, text, completed}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  render();
});

// Add task (button)
addTaskBtn.addEventListener('click', () => {
  handleAdd();
});

// Add task (Enter key)
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleAdd();
  }
});

function handleAdd() {
  const text = taskInput.value.trim();
  if (!text) {
    // small, non-blocking feedback
    taskInput.focus();
    return;
  }
  const newTask = { id: generateId(), text, completed: false };
  tasks.push(newTask);
  saveToStorage();
  render();
  taskInput.value = '';
  taskInput.focus();
}

// Event delegation for taskList (toggle & delete)
taskList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.matches('.delete-btn')) {
    deleteTask(id);
  } else if (e.target.matches('.toggle-complete')) {
    toggleComplete(id, e.target.checked);
  }
});

// Clear completed
clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.completed);
  saveToStorage();
  render();
});

// Clear all (confirmation)
clearAllBtn.addEventListener('click', () => {
  if (!confirm('Clear all tasks?')) return;
  tasks = [];
  saveToStorage();
  render();
});

// --- Helpers ---
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error('Saving to localStorage failed:', err);
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Loading from localStorage failed:', err);
    tasks = [];
  }
}

function render() {
  taskList.innerHTML = '';
  if (!tasks.length) {
    emptyMsg.style.display = '';
  } else {
    emptyMsg.style.display = 'none';
    tasks.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.dataset.id = task.id;

      li.innerHTML = `
        <div class="task-left">
          <label>
            <input type="checkbox" class="toggle-complete" ${task.completed ? 'checked' : ''}>
            <span class="task-text ${task.completed ? 'completed' : ''}"></span>
          </label>
        </div>
        <div class="task-actions">
          <button class="delete-btn" aria-label="Delete task">Delete</button>
        </div>
      `;

      li.querySelector('.task-text').textContent = task.text;
      taskList.appendChild(li);
    });
  }
}

function toggleComplete(id, completed) {
  const idx = tasks.findIndex(t => t.id === id);
  if (idx === -1) return;
  tasks[idx].completed = !!completed;
  saveToStorage();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveToStorage();
  render();
}
