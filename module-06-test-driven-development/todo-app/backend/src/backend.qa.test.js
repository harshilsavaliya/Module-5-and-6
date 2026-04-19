const { tasks, validateTaskPayload, createTask, toggleCompletion } = require('./taskStore');

describe('QA backend unit coverage', () => {
  afterEach(() => {
    tasks.length = 0;
  });

  test('TC-UNIT-101 rejects missing and blank task titles', () => {
    expect(validateTaskPayload({})).toBe('Task title is required.');
    expect(validateTaskPayload({ title: '' })).toBe('Task title is required.');
    expect(validateTaskPayload({ title: '   ' })).toBe('Task title is required.');
  });

  test('TC-UNIT-102 accepts a valid task payload', () => {
    expect(
      validateTaskPayload({
        title: 'Prepare lab notes',
        due: '2026-04-20',
        notes: 'Bring reference sheet'
      })
    ).toBeNull();
  });

  test('TC-UNIT-103 creates a task with trimmed values and default completion state', () => {
    const created = createTask({
      title: '  Write more tests  ',
      due: '',
      notes: '  Check contract fields  '
    });

    expect(created.title).toBe('Write more tests');
    expect(created.notes).toBe('Check contract fields');
    expect(created.due).toBeNull();
    expect(created.completed).toBe(false);
    expect(typeof created.id).toBe('string');
    expect(typeof created.createdAt).toBe('string');
  });

  test('TC-UNIT-104 returns null when toggling an unknown task id', () => {
    expect(toggleCompletion('missing-task-id')).toBeNull();
  });
});
