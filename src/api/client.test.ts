import { describe, expect, it, vi } from 'vitest';
import { ApiError, apiRequest, configureApiClient } from './client';

function mockFetch(status: number, body: unknown) {
  const fetchMock = vi.fn().mockImplementation(async () =>
    new Response(body === undefined ? '' : JSON.stringify(body), { status }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('apiRequest', () => {
  it('calls the configured base URL and parses JSON', async () => {
    const fetchMock = mockFetch(200, { status: 'Healthy' });

    const result = await apiRequest<{ status: string }>('/health', { anonymous: true });

    expect(result).toEqual({ status: 'Healthy' });
    expect(fetchMock).toHaveBeenCalledWith('http://api.test/health', expect.anything());
  });

  it('adds the bearer token unless the request is anonymous', async () => {
    configureApiClient({ tokenProvider: () => 'token-123' });
    const fetchMock = mockFetch(200, {});

    await apiRequest('/admin/members');
    await apiRequest('/health', { anonymous: true });

    const authed = fetchMock.mock.calls[0][1] as RequestInit;
    const anon = fetchMock.mock.calls[1][1] as RequestInit;
    expect((authed.headers as Record<string, string>).Authorization).toBe('Bearer token-123');
    expect((anon.headers as Record<string, string>).Authorization).toBeUndefined();
  });

  it('throws ApiError with the server message on failure', async () => {
    mockFetch(400, { title: 'Reason is required' });

    await expect(apiRequest('/admin/applications/1/reject', { method: 'POST', body: {} }))
      .rejects.toMatchObject({ name: 'ApiError', status: 400, message: 'Reason is required' });
  });

  it('calls the unauthorized handler on 401', async () => {
    const onUnauthorized = vi.fn();
    configureApiClient({ unauthorizedHandler: onUnauthorized });
    mockFetch(401, { title: 'Unauthorized' });

    await expect(apiRequest('/admin/members')).rejects.toBeInstanceOf(ApiError);
    expect(onUnauthorized).toHaveBeenCalledOnce();
  });
});
