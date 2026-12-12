import { NavLink, Outlet } from 'react-router-dom';
import { env } from '../config/env';

/**
 * Minimal shell for SIL-13. The full sidebar with every admin section and
 * queue counts is built in SIL-49.
 */
export function AdminLayout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">SIlink Admin</div>
        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
        </nav>
        {env.appEnv !== 'production' && <div className="env-badge">{env.appEnv}</div>}
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
