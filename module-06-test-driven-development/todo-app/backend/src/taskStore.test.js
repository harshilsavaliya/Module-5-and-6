const { tasks, toggleCompletion } = require('./taskStore');

describe('toggleCompletion', () => {
  afterEach(() => {
    tasks.length = 0;
  });

  test('flips task.completed for an in-memory task list', () => {
    const task = { id: 'task-1', title: 'Write test', completed: false };
    tasks.push(task);

    const updatedTask = toggleCompletion(task.id);

    expect(updatedTask.completed).toBe(true);
    expect(task.completed).toBe(true);
  });
});
