import { Grid } from '@mui/material';
import { MovementCard } from './MovementCard';

export type MovementGridItem = {
  id: number;
  name: string;
  difficulty: string;
  isCompleted: boolean;
};

type MovementGridProps = {
  movements: MovementGridItem[];
  isAuthorized: boolean;
  onView: (movementId: number) => void;
};

export function MovementGrid({
  movements,
  isAuthorized,
  onView,
}: MovementGridProps) {
  return (
    <Grid container spacing={3}>
      {movements.map((movement) => (
        <Grid key={movement.id} size={{ xs: 12, sm: 6, lg: 4 }}>
          <MovementCard
            name={movement.name}
            difficulty={movement.difficulty}
            isCompleted={movement.isCompleted}
            isAuthorized={isAuthorized}
            onView={() => onView(movement.id)}
          />
        </Grid>
      ))}
    </Grid>
  );
}