import { CapabilityCard } from './CapabilityCard.js';

type WorkoutData = {
  suggestions: { title: string; reason?: string }[];
};

const userEmail = 'mona@example.com';

export default function Workouts() {
  return (
    <CapabilityCard<WorkoutData>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      path={`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`}
      emptyMessage="No workout suggestions yet."
      isEmpty={({ suggestions }) => suggestions.length === 0}
    >
      {({ suggestions }) => (
        <ul>
          {suggestions.map((suggestion) => (
            <li key={suggestion.title}>
              {suggestion.title}{suggestion.reason ? `: ${suggestion.reason}` : ''}
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
