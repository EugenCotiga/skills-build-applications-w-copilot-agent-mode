import { CapabilityCard } from './CapabilityCard.js';

type ActivityData = {
  activities: { type: string; minutes: number; points: number }[];
};

export default function Activities() {
  return (
    <CapabilityCard<ActivityData>
      title="Activities"
      description="Track student activity minutes and points."
      path="/api/activities"
      emptyMessage="No activities yet."
      isEmpty={({ activities }) => activities.length === 0}
    >
      {({ activities }) => (
        <ul>
          {activities.map((activity, index) => (
            <li key={`${activity.type}-${index}`}>
              {activity.type}: {activity.minutes} minutes, {activity.points} points
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
