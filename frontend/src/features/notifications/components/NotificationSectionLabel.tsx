import { Typography } from '@mui/material';

type NotificationSectionLabelProps = {
  label: string;
};

export function NotificationSectionLabel({
  label,
}: NotificationSectionLabelProps) {
  return (
    <Typography
      sx={{
        px: 2.5,
        pt: 1.5,
        pb: 0.5,
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        fontSize: 11,
        fontWeight: 700,
        color: 'text.secondary',
      }}
    >
      {label}
    </Typography>
  );
}