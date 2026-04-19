const { randomUUID } = require('crypto');

const tasks = [];

const validateTaskPayload = (payload) => {
  if (!payload || typeof payload.title !== 'string' || !payload.title.trim()) {
    return 'Task title is required.';
  }
  return null;
};

const createTask = ({ title, due, notes }) => {
  const task = {
    id: randomUUID(),
    title: title.trim(),
    notes: notes ? String(notes).trim() : '',
    due: due || null,
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.unshift(task);
  return task;
};

const toggleCompletion = (id) => {
  const task = tasks.find((entry) => entry.id === id);
  if (!task) {
    return null;
  }

  task.completed = !task.completed;
  return task;
};

module.exports = {
  tasks,
  validateTaskPayload,
  createTask,
  toggleCompletion
};
