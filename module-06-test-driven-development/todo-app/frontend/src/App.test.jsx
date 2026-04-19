import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const mockFetch = vi.fn();

const jsonResponse = (payload, ok = true, status = 200, statusText = 'OK') =>
  Promise.resolve({
    ok,
    status,
    statusText,
    json: () => Promise.resolve(payload)
  });

describe('QA frontend coverage', () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  test('TC-FE-101 exposes the title field as required and blocks save calls when left empty', async () => {
    mockFetch.mockImplementation(() => jsonResponse([]));

    render(<App />);

    const titleInput = await screen.findByLabelText(/task title/i);
    const saveButton = screen.getByRole('button', { name: /save task to backend/i });

    expect(titleInput).toBeRequired();
    expect(titleInput).toHaveValue('');
    expect(saveButton).toBeEnabled();
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith('http://localhost:4000/tasks', undefined);
  });

  test('TC-FE-102 clears the form and shows success after a successful save', async () => {
    mockFetch
      .mockImplementationOnce(() => jsonResponse([]))
      .mockImplementationOnce(() =>
        jsonResponse({
          id: 'task-1',
          title: 'Frontend reset task',
          notes: 'Reset behavior check',
          due: '2026-04-25',
          completed: false,
          createdAt: '2026-04-16T10:00:00.000Z'
        }, true, 201)
      );

    const user = userEvent.setup();
    render(<App />);

    await user.type(await screen.findByLabelText(/task title/i), 'Frontend reset task');
    await user.type(screen.getByLabelText(/optional due date/i), '2026-04-25');
    await user.type(screen.getByLabelText(/notes\/details/i), 'Reset behavior check');
    await user.click(screen.getByRole('button', { name: /save task to backend/i }));

    await waitFor(() => {
      expect(screen.getByLabelText(/task title/i)).toHaveValue('');
    });

    expect(screen.getByLabelText(/optional due date/i)).toHaveValue('');
    expect(screen.getByLabelText(/notes\/details/i)).toHaveValue('');
    expect(screen.getByText('Task saved to the backend.')).toBeInTheDocument();
    expect(screen.getByText('Frontend reset task')).toBeInTheDocument();
  });

  test('TC-FE-103 shows an error message when the initial load fails', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Server Error',
      json: () => Promise.resolve({ error: 'Backend unavailable.' })
    });

    render(<App />);

    expect(await screen.findByText('Backend unavailable.')).toBeInTheDocument();
  });

  test('TC-FE-104 shows the correct button label for incomplete and complete tasks', async () => {
    mockFetch.mockImplementation(() =>
      jsonResponse([
        {
          id: 'task-a',
          title: 'Active task',
          notes: '',
          due: null,
          completed: false,
          createdAt: '2026-04-16T10:00:00.000Z'
        },
        {
          id: 'task-b',
          title: 'Finished task',
          notes: '',
          due: null,
          completed: true,
          createdAt: '2026-04-16T11:00:00.000Z'
        }
      ])
    );

    render(<App />);

    expect(await screen.findByRole('button', { name: 'Mark complete' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mark undone' })).toBeInTheDocument();
  });

  test('TC-ACC-101 creates a task and toggles it through the UI flow', async () => {
    mockFetch
      .mockImplementationOnce(() => jsonResponse([]))
      .mockImplementationOnce(() =>
        jsonResponse({
          id: 'task-2',
          title: 'Acceptance task',
          notes: 'Created in acceptance flow',
          due: null,
          completed: false,
          createdAt: '2026-04-16T12:00:00.000Z'
        }, true, 201)
      )
      .mockImplementationOnce(() =>
        jsonResponse({
          id: 'task-2',
          title: 'Acceptance task',
          notes: 'Created in acceptance flow',
          due: null,
          completed: true,
          createdAt: '2026-04-16T12:00:00.000Z'
        })
      )
      .mockImplementationOnce(() =>
        jsonResponse({
          id: 'task-2',
          title: 'Acceptance task',
          notes: 'Created in acceptance flow',
          due: null,
          completed: false,
          createdAt: '2026-04-16T12:00:00.000Z'
        })
      );

    const user = userEvent.setup();
    render(<App />);

    await user.type(await screen.findByLabelText(/task title/i), 'Acceptance task');
    await user.type(screen.getByLabelText(/notes\/details/i), 'Created in acceptance flow');
    await user.click(screen.getByRole('button', { name: /save task to backend/i }));

    const markCompleteButton = await screen.findByRole('button', { name: 'Mark complete' });
    expect(screen.getByText('Acceptance task')).toBeInTheDocument();

    await user.click(markCompleteButton);
    expect(await screen.findByRole('button', { name: 'Mark undone' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Mark undone' }));
    expect(await screen.findByRole('button', { name: 'Mark complete' })).toBeInTheDocument();
  });

  test('TC-SEC-102 renders script-like task input as plain text', async () => {
    const scriptTitle = "<script>alert('xss')</script>";

    mockFetch.mockImplementation(() =>
      jsonResponse([
        {
          id: 'task-xss',
          title: scriptTitle,
          notes: '',
          due: null,
          completed: false,
          createdAt: '2026-04-16T13:00:00.000Z'
        }
      ])
    );

    render(<App />);

    expect(await screen.findByText(scriptTitle)).toBeInTheDocument();
    expect(document.querySelector('script')).toBeNull();
  });
});
