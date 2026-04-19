const baseUrl = process.argv[2];

if (!baseUrl) {
  throw new Error('Base URL argument is required.');
}

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const request = async (path, options = {}) => {
  const response = await fetch(`${baseUrl}${path}`, options);
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;

  return {
    status: response.status,
    body
  };
};

const run = async () => {
  const results = [];

  const getTasks = await request('/tasks');
  assert(getTasks.status === 200, 'TC-API-101 failed: GET /tasks did not return 200.');
  assert(Array.isArray(getTasks.body), 'TC-API-101 failed: GET /tasks did not return an array.');
  results.push('PASS TC-API-101 / TC-SMOKE-101');

  const missingTitle = await request('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notes: 'Missing title payload' })
  });
  assert(missingTitle.status === 400, 'TC-API-102 failed: POST without title did not return 400.');
  assert(missingTitle.body.error === 'Task title is required.', 'TC-API-102 failed: validation message mismatch.');
  results.push('PASS TC-API-102');

  const created = await request('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Integration create task ${Date.now()}`,
      due: null,
      notes: 'Created in integration flow'
    })
  });
  assert(created.status === 201, 'TC-INT-101 failed: POST /tasks did not return 201.');
  assert(typeof created.body.id === 'string', 'TC-API-104 failed: id missing.');
  assert(typeof created.body.createdAt === 'string', 'TC-API-104 failed: createdAt missing.');
  assert(created.body.completed === false, 'TC-API-104 failed: created task was not incomplete.');
  results.push('PASS TC-INT-101 / TC-API-104 / TC-SMOKE-103');

  const firstToggle = await request(`/tasks/${created.body.id}/complete`, { method: 'PATCH' });
  const secondToggle = await request(`/tasks/${created.body.id}/complete`, { method: 'PATCH' });
  assert(firstToggle.status === 200 && firstToggle.body.completed === true, 'TC-INT-102 failed: first toggle did not complete the task.');
  assert(secondToggle.status === 200 && secondToggle.body.completed === false, 'TC-INT-103 failed: second toggle did not undo the task.');
  results.push('PASS TC-INT-102 / TC-INT-103 / TC-REG-101');

  const missingTask = await request('/tasks/missing-task-id/complete', { method: 'PATCH' });
  assert(missingTask.status === 404, 'TC-API-103 failed: unknown task did not return 404.');
  assert(missingTask.body.error === 'Task not found.', 'TC-API-103 failed: missing task error mismatch.');
  results.push('PASS TC-API-103');

  const emptyTitle = await request('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '' })
  });
  const blankTitle = await request('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '   ' })
  });
  assert(emptyTitle.status === 400 && blankTitle.status === 400, 'TC-SEC-101 failed: invalid titles were accepted.');
  results.push('PASS TC-SEC-101 / TC-REG-102');

  const largePayload = await request('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Large payload ${Date.now()}`,
      notes: 'x'.repeat(10000)
    })
  });
  const followUp = await request('/tasks');
  assert(largePayload.status === 201, 'TC-SEC-103 failed: large payload request did not return 201.');
  assert(followUp.status === 200, 'TC-SEC-103 failed: follow-up GET /tasks did not return 200.');
  results.push('PASS TC-SEC-103');

  for (const result of results) {
    console.log(result);
  }
};

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
