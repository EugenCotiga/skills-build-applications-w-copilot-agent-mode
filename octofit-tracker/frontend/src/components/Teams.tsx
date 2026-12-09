import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type TeamData = { teams: { name: string; members: string[] }[] };
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: TeamData };

export default function Teams() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    getJson<TeamData>('/api/teams').then(
      (data) => {
        if (active) setState({ status: 'success', data });
      },
      (error: unknown) => {
        if (active) {
          setState({
            status: 'error',
            message: error instanceof Error ? error.message : 'Unknown error',
          });
        }
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">Teams</h2>
        <p>Manage teams and members.</p>
        {state.status === 'loading' && <p role="status">Loading teams...</p>}
        {state.status === 'error' && (
          <p role="alert">Unable to load teams: {state.message}</p>
        )}
        {state.status === 'success' && state.data.teams.length === 0 && (
          <p>No teams yet.</p>
        )}
        {state.status === 'success' && state.data.teams.length > 0 && (
          <ul>
            {state.data.teams.map((team) => (
              <li key={team.name}>{team.name} ({team.members.length} members)</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
