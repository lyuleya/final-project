import { Box, Card, CardContent, Tooltip, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

type StatItem = {
  label: string;
  value: string;
  tooltip: string;
};

type MovementStatCardsProps = {
  stats: StatItem[];
};

export function MovementStatCards({ stats }: MovementStatCardsProps) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: `repeat(${stats.length}, minmax(0, 1fr))`,
        },
        gap: 2,
      }}
    >
      {stats.map((stat) => (
        <Tooltip key={stat.label} title={stat.tooltip} placement="top" arrow>
          <Card elevation={0} sx={{ cursor: 'default' }}>
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
                <InfoOutlinedIcon sx={{ fontSize: '0.85rem', color: 'text.disabled' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {stat.value}
              </Typography>
            </CardContent>
          </Card>
        </Tooltip>
      ))}
    </Box>
  );
}