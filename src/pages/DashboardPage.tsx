import { useEffect, useState } from 'react';
import { getHealth } from '../api/health';

type HealthState =
  | { kind: 'loading' }
  | { kind: 'ok'; status: string }
  | { kind: 'error'; message: string };

export function DashboardPage() {
  const [health, setHealth] = useState<HealthState>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    getHealth(controller.signal)
      .then((result) => setHealth({ kind: 'ok', status: result.status }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setHealth({
          kind: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      });
    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1>Dashboard</h1>
      <p className="muted">Metrics arrive with SIL-57. For now this page checks the API connection.</p>
      <div className="card" role="status" aria-live="polite">
        <strong>API status: </strong>
        {health.kind === 'loading' && <span>Checking…</span>}
        {health.kind === 'ok' && <span className="ok">Connected ({health.status})</span>}
        {health.kind === 'error' && <span className="error">Unreachable — {health.message}</span>}
      </div>
    </section>
  );
}
