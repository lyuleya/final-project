import { Box, Button, Divider, Menu, MenuItem } from '@mui/material';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { Link as RouterLink } from 'react-router-dom';
import { DANCE_NAVIGATION_ITEMS } from '../../../shared/config/dance-navigation';
import { useI18n } from '../../../shared/i18n/useI18n';

type NavigationItem = {
  key: string;
  label: string;
  path: string;
};

type DesktopHeaderNavigationProps = {
  navigationItems: NavigationItem[];
  currentPath: string;
  isAuthorized: boolean;
  isDanceSectionActive: boolean;
  menuAnchorEl: HTMLElement | null;
  onOpenDanceMenu: (anchorElement: HTMLElement) => void;
  onCloseDanceMenu: () => void;
  onLogout: () => void;
};

export function DesktopHeaderNavigation({
  navigationItems,
  currentPath,
  isAuthorized,
  isDanceSectionActive,
  menuAnchorEl,
  onOpenDanceMenu,
  onCloseDanceMenu,
  onLogout,
}: DesktopHeaderNavigationProps) {
  const { t } = useI18n();

  const isDanceMenuOpen = Boolean(menuAnchorEl);
  const isLoginPage = currentPath === '/login';
  const isRegisterPrimary = !isLoginPage;

  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        gap: 1,
        flexGrow: 1,
        justifyContent: 'center',
      }}
    >
      <Button
        color={isDanceSectionActive ? 'primary' : 'inherit'}
        endIcon={<KeyboardArrowDownRoundedIcon />}
        onMouseEnter={(event) => onOpenDanceMenu(event.currentTarget)}
        onClick={(event) => onOpenDanceMenu(event.currentTarget)}
        sx={{
          borderRadius: '999px',
          px: 2,
          fontWeight: isDanceSectionActive ? 700 : 400,
          color: isDanceSectionActive ? 'primary.main' : 'text.primary',
        }}
      >
        {t('dances')}
      </Button>

      <Menu
        anchorEl={menuAnchorEl}
        open={isDanceMenuOpen}
        onClose={onCloseDanceMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        slotProps={{
          list: { onMouseLeave: onCloseDanceMenu, sx: { py: 1 } },
          paper: {
            sx: {
              mt: 1,
              borderRadius: '20px',
              minWidth: 240,
              boxShadow: '0 18px 40px rgba(26, 26, 26, 0.12)',
            },
          },
        }}
      >
        <MenuItem component={RouterLink} to="/" onClick={onCloseDanceMenu} sx={{ fontWeight: 400 }}>
          {t('allDances')}
        </MenuItem>
        <Divider />
        {DANCE_NAVIGATION_ITEMS.map((danceItem) => (
          <MenuItem
            key={danceItem.id}
            component={RouterLink}
            to={danceItem.path}
            onClick={onCloseDanceMenu}
            sx={{ fontWeight: 400 }}
          >
            {t(danceItem.labelKey as never)}
          </MenuItem>
        ))}
      </Menu>

      {navigationItems.map((item) => {
        const isActive = currentPath === item.path;
        return (
          <Button
            key={item.key}
            component={RouterLink}
            to={item.path}
            color={isActive ? 'primary' : 'inherit'}
            sx={{
              borderRadius: '999px',
              px: 2,
              fontWeight: isActive ? 700 : 400,
              color: isActive ? 'primary.main' : 'text.primary',
            }}
          >
            {item.label}
          </Button>
        );
      })}

      {isAuthorized ? (
        <Button
          variant="outlined"
          color="primary"
          onClick={onLogout}
          sx={{ borderRadius: '999px', px: 2.5, fontWeight: 600 }}
        >
          {t('logout')}
        </Button>
      ) : (
        <>
          <Button
            component={RouterLink}
            to="/login"
            variant={isLoginPage ? 'contained' : 'text'}
            color={isLoginPage ? 'primary' : 'inherit'}
            sx={{
              borderRadius: '999px',
              px: 2.5,
              fontWeight: isLoginPage ? 700 : 400,
              color: isLoginPage ? undefined : 'text.primary',
              boxShadow: 'none',
            }}
          >
            {t('login')}
          </Button>
          <Button
            component={RouterLink}
            to="/register"
            variant={isRegisterPrimary ? 'contained' : 'text'}
            color={isRegisterPrimary ? 'primary' : 'inherit'}
            sx={{
              borderRadius: '999px',
              px: 2.5,
              fontWeight: isRegisterPrimary ? 700 : 400,
              color: isRegisterPrimary ? undefined : 'text.primary',
              boxShadow: 'none',
            }}
          >
            {t('register')}
          </Button>
        </>
      )}
    </Box>
  );
}