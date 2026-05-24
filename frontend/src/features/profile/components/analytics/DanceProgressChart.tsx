import { Box, Card, CardContent, LinearProgress, Typography } from '@mui/material';

type DanceProgressChartProps = {
  title: string;
  data: { name: string; completed: number; total: number }[];
};

function calculateProgress(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

const EMPTY_DATA = [
  { name: '—', completed: 0, total: 1 },
  { name: '—', completed: 0, total: 1 },
  { name: '—', completed: 0, total: 1 },
];

export function DanceProgressChart({ title, data }: DanceProgressChartProps) {
  const isEmpty = data.length === 0;
  const displayData = isEmpty ? EMPTY_DATA : data;

  return (
    <Card elevation={0} sx={{ height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          {title}
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {displayData.map((item, index) => (
            <Box key={isEmpty ? index : item.name}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 2,
                  mb: 1,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: isEmpty ? 'text.disabled' : 'text.primary',
                  }}
                >
                  {item.name}
                </Typography>

                {!isEmpty ? (
                  <Typography color="text.secondary">
                    {item.completed}/{item.total}
                  </Typography>
                ) : null}
              </Box>

              <LinearProgress
                variant="determinate"
                value={calculateProgress(item.completed, item.total)}
                sx={{
                  height: 8,
                  borderRadius: '999px',
                  bgcolor: '#F3F3F3',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: '999px',
                    bgcolor: isEmpty ? '#E0E0E0' : undefined,
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
