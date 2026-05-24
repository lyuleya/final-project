import { Grid } from '@mui/material';
import { DanceCard } from './DanceCard';

export type DanceGridItem = {
  id: number;
  name: string;
  description: string;
  difficulty: string;
  movementsCount: number;
  completedCount?: number;
};

type DanceGridProps = {
  dances: DanceGridItem[];
  onDanceClick: (danceId: number) => void;
};

export function DanceGrid({
  dances,
  onDanceClick,
}: DanceGridProps) {
  return (
    <Grid container spacing={3}>
      {dances.map((dance) => (
        <Grid key={dance.id} size={{ xs: 12, sm: 6, lg: 4 }}>
          <DanceCard
            name={dance.name}
            description={dance.description}
            difficulty={dance.difficulty}
            movementsCount={dance.movementsCount}
            completedCount={dance.completedCount}
            onClick={() => onDanceClick(dance.id)}
          />
        </Grid>
      ))}
    </Grid>
  );
}