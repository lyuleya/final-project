import {
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { Link as RouterLink } from 'react-router-dom';
import { DANCE_NAVIGATION_ITEMS } from '../../../shared/config/dance-navigation';
import { useI18n } from '../../../shared/i18n/useI18n';
import { NotificationBell } from '../../../features/notifications/components/NotificationBell';
import { LanguageSwitcher } from '../../../shared/components/LanguageSwitcher';

type NavigationItem = {
  key: string;
  label: string;
  path: string;
};

type MobileHeaderDrawerProps = {
  isOpen: boolean;
  isAuthorized: boolean;
  isDanceMenuOpen: boolean;
  navigationItems: NavigationItem[];
  currentPath: string;
  onClose: () => void;
  onToggleDanceMenu: () => void;
  onLogout: () => void;
};

function getNavItemStyles(isActive: boolean) {
  return {
    borderRadius: '12px',
    color: isActive ? 'primary.main' : 'text.primary',
    '& .MuiListItemText-primary': {
      fontWeight: isActive ? 600 : 400,
      fontSize: '0.95rem',
    },
    '&:hover': {
      bgcolor: 'primary.light',
      color: 'primary.main',
    },
  };
}

export function MobileHeaderDrawer({
  isOpen,
  isAuthorized,
  isDanceMenuOpen,
  navigationItems,
  currentPath,
  onClose,
  onToggleDanceMenu,
  onLogout,
}: MobileHeaderDrawerProps) {
  const { t } = useI18n();

  const isDanceSectionActive =
    currentPath === '/' ||
    currentPath.startsWith('/dance/') ||
    currentPath.startsWith('/movement/');

  const isLoginActive = currentPath === '/login';

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      slotProps={{
        paper: { sx: { width: 'min(88vw, 360px)', p: 2 } },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 1,
        }}
      >
        {isAuthorized ? <NotificationBell /> : <Box />}
        <IconButton onClick={onClose}>
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      <Box sx={{ mb: 2, alignSelf: 'flex-start' }}>
        <LanguageSwitcher />
      </Box>

      <List sx={{ p: 0 }}>
        <ListItemButton
          onClick={onToggleDanceMenu}
          sx={getNavItemStyles(isDanceSectionActive)}
        >
          <ListItemText primary={t('dances')} />
          <KeyboardArrowDownRoundedIcon
            sx={{
              fontSize: 18,
              color: isDanceSectionActive ? 'primary.main' : 'text.secondary',
              transform: isDanceMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease',
            }}
          />
        </ListItemButton>

        <Collapse in={isDanceMenuOpen} timeout="auto" unmountOnExit>
          <List sx={{ pl: 2 }}>
            <ListItemButton
              component={RouterLink}
              to="/"
              onClick={onClose}
              sx={getNavItemStyles(currentPath === '/')}
            >
              <ListItemText primary={t('allDances')} />
            </ListItemButton>

            {DANCE_NAVIGATION_ITEMS.map((danceItem) => (
              <ListItemButton
                key={danceItem.id}
                component={RouterLink}
                to={danceItem.path}
                onClick={onClose}
                sx={getNavItemStyles(currentPath === danceItem.path)}
              >
                <ListItemText primary={t(danceItem.labelKey as never)} />
              </ListItemButton>
            ))}
          </List>
        </Collapse>

        {navigationItems.map((item) => (
          <ListItemButton
            key={item.key}
            component={RouterLink}
            to={item.path}
            onClick={onClose}
            sx={getNavItemStyles(currentPath === item.path)}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}

        {!isAuthorized ? (
          <>
            <ListItemButton
              component={RouterLink}
              to="/login"
              onClick={onClose}
              sx={getNavItemStyles(isLoginActive)}
            >
              <ListItemText primary={t('login')} />
            </ListItemButton>

            <ListItemButton
              component={RouterLink}
              to="/register"
              onClick={onClose}
              sx={getNavItemStyles(!isLoginActive)}
            >
              <ListItemText primary={t('register')} />
            </ListItemButton>
          </>
        ) : null}

        {isAuthorized ? (
          <ListItemButton
            onClick={() => { onLogout(); onClose(); }}
            sx={getNavItemStyles(false)}
          >
            <ListItemText primary={t('logout')} />
          </ListItemButton>
        ) : null}
      </List>
    </Drawer>
  );
}