import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type LeaderboardData = {
  leaderboard: { teamName: string; totalPoints: number; rank: number }[];
};
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: LeaderboardData };

export default function Leaderboard() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    getJson<LeaderboardData>('/api/leaderboard').then(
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
        <h2 className="h4">Leaderboard</h2>
        <p>Compare team point totals.</p>
        {state.status === 'loading' && <p role="status">Loading leaderboard...</p>}
        {state.status === 'error' && (
          <p role="alert">Unable to load leaderboard: {state.message}</p>
        )}
        {state.status === 'success' && state.data.leaderboard.length === 0 && (
          <p>No leaderboard rankings yet.</p>
        )}
        {state.status === 'success' && state.data.leaderboard.length > 0 && (
          <ol>
            {state.data.leaderboard.map((entry) => (
              <li key={entry.teamName}>
                {entry.teamName}: {entry.totalPoints} points (rank {entry.rank})
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
