import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './component/App';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('loads and displays todos from the API', async () => {
  const request = vi.spyOn(axios, 'get').mockResolvedValue({ data: [{ id: 1, title: 'Test todo', is_done: false }] });
  render(<App />);
  expect(await screen.findByText(/Test todo/)).toBeTruthy();
  expect(request).toHaveBeenCalledWith('/api/todo');
});
