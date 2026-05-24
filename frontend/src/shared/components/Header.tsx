import { useMemo, useState } from 'react';
import { AppBar, Container, IconButton, Toolbar } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { useI18n } from '../../shared/i18n/useI18n';
import { HeaderBrand } from './header/HeaderBrand';
import { DesktopHeaderNavigation } from './header/DesktopHeaderNavigation';
import { HeaderActions } from './header/HeaderActions';
import { MobileHeaderDrawer } from './header/MobileHeaderDrawer';

export function Header() {
  const { isAuthorized, logout } = useAuth();
  const { t } = useI18n();
  const location = useLocation();

  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileDanceMenuOpen, setIsMobileDanceMenuOpen] = useState(false);

  const isDanceSectionActive = useMemo(() => {
    return (
      location.pathname === '/' ||
      location.pathname.startsWith('/dance/') ||
      location.pathname.startsWith('/movement/')
    );
  }, [location.pathname]);

  const navigationItems = useMemo(() => {
    if (!isAuthorized) return [];

    return [
      { key: 'profile', label: t('profile'), path: '/profile' },
      { key: 'chat', label: t('chat'), path: '/chat' },
      { key: 'challenges', label: t('challengesTitle'), path: '/challenges' },
    ];
  }, [isAuthorized, t]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        top: 0,
        backdropFilter: 'blur(14px)',
        bgcolor: 'rgba(255, 255, 255, 0.92)',
        borderBottom: '1px solid',
        borderColor: 'grey.200',
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ minHeight: 80, justifyContent: 'space-between', gap: 2 }}
        >
          <HeaderBrand />

          <DesktopHeaderNavigation
            navigationItems={navigationItems}
            currentPath={location.pathname}
            isAuthorized={isAuthorized}
            isDanceSectionActive={isDanceSectionActive}
            menuAnchorEl={menuAnchorEl}
            onOpenDanceMenu={(el) => setMenuAnchorEl(el)}
            onCloseDanceMenu={() => setMenuAnchorEl(null)}
            onLogout={logout}
          />

          <HeaderActions isAuthorized={isAuthorized} />

          <IconButton
            onClick={() => setIsDrawerOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <MobileHeaderDrawer
        isOpen={isDrawerOpen}
        isAuthorized={isAuthorized}
        isDanceMenuOpen={isMobileDanceMenuOpen}
        navigationItems={navigationItems}
        currentPath={location.pathname}
        onClose={() => { setIsDrawerOpen(false); setIsMobileDanceMenuOpen(false); }}
        onToggleDanceMenu={() => setIsMobileDanceMenuOpen((v) => !v)}
        onLogout={logout}
      />
    </AppBar>
  );
}