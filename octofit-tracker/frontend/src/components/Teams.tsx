import { CapabilityCard } from './CapabilityCard.js';

type TeamData = { teams: { name: string; members: string[] }[] };

export default function Teams() {
  return (
    <CapabilityCard<TeamData>
      title="Teams"
      description="Manage teams and members."
      path="/api/teams"
      emptyMessage="No teams yet."
      isEmpty={({ teams }) => teams.length === 0}
    >
      {({ teams }) => (
        <ul>
          {teams.map((team) => <li key={team.name}>{team.name} ({team.members.length} members)</li>)}
        </ul>
      )}
    </CapabilityCard>
  );
}
