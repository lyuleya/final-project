import { Box } from '@mui/material';
import { NotificationBell } from '../../../features/notifications/components/NotificationBell';
import { LanguageSwitcher } from '../LanguageSwitcher';

type HeaderActionsProps = {
  isAuthorized: boolean;
};

export function HeaderActions({ isAuthorized }: HeaderActionsProps) {
  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        gap: 1,
        flexShrink: 0,
      }}
    >
      {isAuthorized ? <NotificationBell /> : null}
      <LanguageSwitcher />
    </Box>
  );
}