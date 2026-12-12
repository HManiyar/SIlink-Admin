import { apiRequest } from './client';

export interface HealthResponse {
  status: string;
}

/** Calls the API's /health endpoint (SIL-11). */
export function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/health', { anonymous: true, signal });
}
