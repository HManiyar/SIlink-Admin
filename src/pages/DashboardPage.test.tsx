import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { routes } from '../router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe('Dashboard', () => {
  it('shows the API as connected when /health responds', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'Healthy' }), { status: 200 })),
    );

    renderAt('/');

    expect(await screen.findByText('Connected (Healthy)')).toBeInTheDocument();
  });

  it('shows the API as unreachable when /health fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));

    renderAt('/');

    expect(await screen.findByText(/Unreachable/)).toBeInTheDocument();
  });

  it('shows a not-found page for unknown routes', () => {
    vi.stubGlobal('fetch', vi.fn());

    renderAt('/does-not-exist');

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
