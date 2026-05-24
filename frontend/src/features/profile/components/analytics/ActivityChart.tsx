import { Box, Card, CardContent, Typography } from '@mui/material';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { useElementSize } from '../../../../shared/hooks/useElementSize';
import { useI18n } from '../../../../shared/i18n/useI18n';
import { pluralizeMovements } from '../../../../shared/utils/pluralize.utils';

type ActivityChartProps = {
  title: string;
  tooltipLabel: string;
  data: { day: string; minutes: number }[];
};

const CHART_COLOR = '#824880';
const CHART_HEIGHT = 280;

export function ActivityChart({ title, data }: ActivityChartProps) {
  const { elementRef, width } = useElementSize<HTMLDivElement>();
  const { language } = useI18n();
  const isEmpty = data.length === 0;

  const chartData = isEmpty
    ? [
      { day: '', minutes: 0 },
      { day: '', minutes: 0 },
    ]
    : data;

  return (
    <Card elevation={0} sx={{ width: '100%', minWidth: 0 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          {title}
        </Typography>

        <Box
          ref={elementRef}
          sx={{ width: '100%', height: CHART_HEIGHT, position: 'relative' }}
        >
          {width > 0 ? (
            <AreaChart
              width={width}
              height={CHART_HEIGHT}
              data={chartData}
              margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={CHART_COLOR}
                    stopOpacity={isEmpty ? 0 : 0.3}
                  />
                  <stop offset="95%" stopColor={CHART_COLOR} stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F0F0F0"
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: '#7A7F8C' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#7A7F8C' }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />

              {!isEmpty ? (
                <Tooltip
                  formatter={(value) => [
                    `${value} ${pluralizeMovements(Number(value), language)}`,
                    '',
                  ]}
                  contentStyle={{ borderRadius: 12, border: '1px solid #E8E8E8' }}
                />
              ) : null}

              <Area
                isAnimationActive={false}
                type="monotone"
                dataKey="minutes"
                stroke={isEmpty ? 'transparent' : CHART_COLOR}
                strokeWidth={3}
                fill="url(#activityGradient)"
                dot={false}
                activeDot={isEmpty ? false : { r: 5, fill: CHART_COLOR }}
              />
            </AreaChart>
          ) : null}
        </Box>
      </CardContent>
    </Card>
  );
}

