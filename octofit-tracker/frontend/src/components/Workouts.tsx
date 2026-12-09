import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type WorkoutData = {
  suggestions: { title: string; reason?: string }[];
};
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: WorkoutData };

const userEmail = 'mona@example.com';

export default function Workouts() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    getJson<WorkoutData>(`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`).then(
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
        <h2 className="h4">Workout suggestions</h2>
        <p>Recommend workouts from activity patterns.</p>
        {state.status === 'loading' && <p role="status">Loading workout suggestions...</p>}
        {state.status === 'error' && (
          <p role="alert">Unable to load workout suggestions: {state.message}</p>
        )}
        {state.status === 'success' && state.data.suggestions.length === 0 && (
          <p>No workout suggestions yet.</p>
        )}
        {state.status === 'success' && state.data.suggestions.length > 0 && (
          <ul>
            {state.data.suggestions.map((suggestion) => (
              <li key={suggestion.title}>
                {suggestion.title}{suggestion.reason ? `: ${suggestion.reason}` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
