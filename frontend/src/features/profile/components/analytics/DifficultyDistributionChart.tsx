import { Box, Card, CardContent, Typography } from '@mui/material';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';
import { useElementSize } from '../../../../shared/hooks/useElementSize';

type DifficultyDistributionChartProps = {
  title: string;
  data: { name: string; value: number }[];
};

const CHART_COLORS = ['#824880', '#B07DB0', '#DEC5DE'];
const CHART_HEIGHT = 220;
const EMPTY_DATA = [{ name: '', value: 1 }];

export function DifficultyDistributionChart({
  title,
  data,
}: DifficultyDistributionChartProps) {
  const { elementRef, width } = useElementSize<HTMLDivElement>();
  const isEmpty = data.length === 0;
  const chartData = isEmpty ? EMPTY_DATA : data;

  return (
    <Card elevation={0} sx={{ width: '100%', minWidth: 0, height: '100%' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          {title}
        </Typography>

        <Box
          ref={elementRef}
          sx={{ width: '100%', height: CHART_HEIGHT, position: 'relative' }}
        >
          {width > 0 ? (
            <PieChart width={width} height={CHART_HEIGHT}>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={92}
                paddingAngle={isEmpty ? 0 : 4}
                startAngle={90}
                endAngle={-270}
                isAnimationActive={false}
              >
                {isEmpty ? (
                  <Cell fill="#F0F0F0" stroke="none" />
                ) : (
                  data.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                      stroke="none"
                    />
                  ))
                )}
              </Pie>
              {!isEmpty ? (
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #E8E8E8' }}
                />
              ) : null}
            </PieChart>
          ) : null}
        </Box>

        {!isEmpty ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
            {data.map((item, index) => (
              <Box
                key={item.name}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 2,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: CHART_COLORS[index % CHART_COLORS.length],
                    }}
                  />
                  <Typography color="text.secondary">{item.name}</Typography>
                </Box>
                <Typography sx={{ fontWeight: 600 }}>{item.value}</Typography>
              </Box>
            ))}
          </Box>
        ) : null}
      </CardContent>
    </Card>
  );
}

