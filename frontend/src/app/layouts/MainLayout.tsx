import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Footer } from '../../shared/components/Footer';
import { Header } from '../../shared/components/Header';
import { PAGE_PADDING_TOP, PAGE_PADDING_BOTTOM } from '../../shared/theme/app-theme';

export function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Header />

      <Container
        maxWidth="lg"
        sx={{
          pt: PAGE_PADDING_TOP,
          pb: PAGE_PADDING_BOTTOM,
          flexGrow: 1,
        }}
      >
        <Outlet />
      </Container>

      <Footer />
    </Box>
  );
}