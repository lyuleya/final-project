import { Box, Typography } from '@mui/material';

type CatalogStateProps = {
  message: string;
  color?: 'default' | 'error';
};

export function CatalogState({ message, color = 'default' }: CatalogStateProps) {
  return (
    <Box
      sx={{
        minHeight: 260,
        border: '1px dashed',
        borderColor: color === 'error' ? 'error.main' : 'divider',
        borderRadius: '24px',
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        textAlign: 'center',
        px: 3,
      }}
    >
      <Typography
        variant="h5"
        color={color === 'error' ? 'error' : 'text.primary'}
      >
        {message}
      </Typography>
    </Box>
  );
}