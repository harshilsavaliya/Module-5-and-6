const express = require('express');
const cors = require('cors');
const { tasks, validateTaskPayload, createTask, toggleCompletion } = require('./taskStore');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const validationError = validateTaskPayload(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const task = createTask(req.body);
  return res.status(201).json(task);
});

app.patch('/tasks/:id/complete', (req, res) => {
  const task = toggleCompletion(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  return res.json(task);
});

app.use((err, req, res, next) => {
  console.error('Unexpected error:', err);
  res.status(500).json({ error: 'An unexpected error occurred.' });
});

app.listen(PORT, () => {
  console.log(`ToDo backend listening on http://localhost:${PORT}`);
});
