// Configuration
const API_BASE_URL = 'http://localhost:8080/api/tasks';
let currentFilter = 'all';
let currentView = 'grid';
let allTasks = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  setInterval(loadTasks, 30000); // Auto-refresh every 30 seconds
});

// Load all tasks
async function loadTasks() {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) throw new Error('Failed to fetch tasks');
    
    allTasks = await response.json();
    renderTasks();
    updateStats();
  } catch (error) {
    console.error('Error loading tasks:', error);
    showToast('Failed to load tasks. Make sure the backend is running.', 'error');
  }
}

// Render tasks based on current filter and view
function renderTasks() {
  const container = document.getElementById('tasksContainer');
  const emptyState = document.getElementById('emptyState');
  
  let tasksToRender = allTasks;
  
  // Apply filter
  if (currentFilter !== 'all') {
    tasksToRender = tasksToRender.filter(task => task.status === currentFilter);
  }
  
  // Apply search
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  if (searchTerm) {
    tasksToRender = tasksToRender.filter(task =>
      task.title.toLowerCase().includes(searchTerm) ||
      (task.description && task.description.toLowerCase().includes(searchTerm)) ||
      (task.assignee && task.assignee.toLowerCase().includes(searchTerm))
    );
  }
  
  // Sort by due date
  tasksToRender.sort((a, b) => {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  });
  
  // Clear and render
  container.innerHTML = '';
  
  if (tasksToRender.length === 0) {
    emptyState.style.display = 'block';
    container.classList.remove('list-view');
    return;
  }
  
  emptyState.style.display = 'none';
  
  tasksToRender.forEach(task => {
    const taskCard = createTaskCard(task);
    container.appendChild(taskCard);
  });
}

// Create task card element
function createTaskCard(task) {
  const card = document.createElement('div');
  card.className = `task-card status-${task.status}`;
  
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date();
  const dueDateStr = formatDate(dueDate);
  
  card.innerHTML = `
    <div class="task-header">
      <h3 class="task-title">${escapeHtml(task.title)}</h3>
      <span class="task-status-badge ${task.status}">${formatStatus(task.status)}</span>
    </div>
    ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
    <div class="task-meta">
      <div>
        ${task.assignee ? `<div class="task-assignee">👤 ${escapeHtml(task.assignee)}</div>` : ''}
      </div>
      <div class="task-due-date ${isOverdue ? 'overdue' : ''}">
        ${dueDateStr ? `📅 ${dueDateStr}` : ''}
      </div>
    </div>
    <div class="task-actions">
      <button onclick="editTask(${task.id})">✏️ Edit</button>
      <button onclick="changeStatus(${task.id})" style="background: #dbeafe; color: #1e40af;">⤴️ Status</button>
      <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️ Delete</button>
    </div>
  `;
  
  return card;
}

// Update statistics
function updateStats() {
  const stats = {
    total: allTasks.length,
    TODO: allTasks.filter(t => t.status === 'TODO').length,
    IN_PROGRESS: allTasks.filter(t => t.status === 'IN_PROGRESS').length,
    DONE: allTasks.filter(t => t.status === 'DONE').length
  };
  
  document.getElementById('statTotal').textContent = stats.total;
  document.getElementById('statTodo').textContent = stats.TODO;
  document.getElementById('statInProgress').textContent = stats.IN_PROGRESS;
  document.getElementById('statDone').textContent = stats.DONE;
  document.getElementById('totalTasksCount').textContent = stats.total;
}

// Format date
function formatDate(date) {
  if (!date) return '';
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const isToday = date.toDateString() === now.toDateString();
  const isTomorrow = date.toDateString() === tomorrow.toDateString();
  
  if (isToday) return 'Today ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  if (isTomorrow) return 'Tomorrow ' + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Format status
function formatStatus(status) {
  const map = {
    'TODO': 'To Do',
    'IN_PROGRESS': 'In Progress',
    'DONE': 'Done'
  };
  return map[status] || status;
}

// Handle filter
function handleFilter(event) {
  const filter = event.target.closest('button').dataset.filter;
  currentFilter = filter;
  
  // Update active button
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  event.target.closest('button').classList.add('active');
  
  // Update page title
  const titles = {
    'all': 'All Tasks',
    'TODO': 'To Do Tasks',
    'IN_PROGRESS': 'In Progress Tasks',
    'DONE': 'Completed Tasks'
  };
  document.getElementById('pageTitle').textContent = titles[filter] || 'All Tasks';
  
  renderTasks();
}

// Handle search
function handleSearch() {
  renderTasks();
}

// Switch view
function switchView(view) {
  currentView = view;
  const container = document.getElementById('tasksContainer');
  const buttons = document.querySelectorAll('.view-btn');
  
  buttons.forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-view="${view}"]`).classList.add('active');
  
  if (view === 'list') {
    container.classList.add('list-view');
  } else {
    container.classList.remove('list-view');
  }
}

// Toggle task form modal
function toggleTaskForm() {
  const modal = document.getElementById('taskFormModal');
  modal.classList.toggle('open');
  
  if (!modal.classList.contains('open')) {
    resetForm();
  }
}

// Reset form
function resetForm() {
  document.getElementById('taskForm').reset();
  document.getElementById('taskId').value = '';
  document.getElementById('formTitle').textContent = 'Create New Task';
  document.getElementById('submitBtn').textContent = 'Create Task';
  document.getElementById('taskStatus').value = 'TODO';
}

// Handle form submit
async function handleFormSubmit(event) {
  event.preventDefault();
  
  const id = document.getElementById('taskId').value;
  const payload = {
    title: document.getElementById('taskTitle').value,
    description: document.getElementById('taskDescription').value,
    assignee: document.getElementById('taskAssignee').value || null,
    status: document.getElementById('taskStatus').value,
    dueDate: document.getElementById('taskDueDate').value || null
  };
  
  if (!payload.title.trim()) {
    showToast('Task title is required', 'error');
    return;
  }
  
  try {
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_BASE_URL}/${id}` : API_BASE_URL;
    
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
      const errText = await response.text().catch(() => 'Unknown server error');
      console.error('Server error saving task:', errText);
      showToast('Failed to save task: ' + (errText || 'server error'), 'error');
      return;
    }
    
    showToast(id ? 'Task updated successfully!' : 'Task created successfully!', 'success');
    toggleTaskForm();
    loadTasks();
  } catch (error) {
    console.error('Error saving task:', error);
    showToast('Failed to save task', 'error');
  }
}

// Edit task
async function editTask(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch task');
    
    const task = await response.json();
    
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskAssignee').value = task.assignee || '';
    document.getElementById('taskStatus').value = task.status;
    
    if (task.dueDate) {
      document.getElementById('taskDueDate').value = task.dueDate.replace('Z', '').slice(0, 16);
    }
    
    document.getElementById('formTitle').textContent = 'Edit Task';
    document.getElementById('submitBtn').textContent = 'Update Task';
    
    const modal = document.getElementById('taskFormModal');
    modal.classList.add('open');
  } catch (error) {
    console.error('Error fetching task:', error);
    showToast('Failed to load task', 'error');
  }
}

// Change task status
async function changeStatus(id) {
  const task = allTasks.find(t => t.id === id);
  if (!task) return;
  
  const statuses = ['TODO', 'IN_PROGRESS', 'DONE'];
  const currentIndex = statuses.indexOf(task.status);
  const nextStatus = statuses[(currentIndex + 1) % statuses.length];
  
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...task, status: nextStatus })
    });
    
    if (!response.ok) {
      const errText = await response.text().catch(() => 'Unknown server error');
      console.error('Server error updating status:', errText);
      showToast('Failed to update task status: ' + (errText || 'server error'), 'error');
      return;
    }
    
    showToast(`Task status changed to ${formatStatus(nextStatus)}`, 'success');
    loadTasks();
  } catch (error) {
    console.error('Error updating task:', error);
    showToast('Failed to update task status', 'error');
  }
}

// Delete task
async function deleteTask(id) {
  const task = allTasks.find(t => t.id === id);
  if (!task) return;
  
  if (!confirm(`Are you sure you want to delete "${task.title}"?`)) return;
  
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
    
    if (!response.ok) {
      const errText = await response.text().catch(() => 'Unknown server error');
      console.error('Server error deleting task:', errText);
      showToast('Failed to delete task: ' + (errText || 'server error'), 'error');
      return;
    }
    
    showToast('Task deleted successfully', 'success');
    loadTasks();
  } catch (error) {
    console.error('Error deleting task:', error);
    showToast('Failed to delete task', 'error');
  }
}

// Show toast notification
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Escape HTML
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
