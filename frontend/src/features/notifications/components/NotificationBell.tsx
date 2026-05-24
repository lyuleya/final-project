import { useRef, useState } from 'react';
import { Badge, Box, ClickAwayListener, IconButton } from '@mui/material';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useNotifications } from '../hooks/useNotifications';
import { NotificationsPopover } from './NotificationsPopover';
import { AchievementUnlockModal } from '../../profile/components/achievements/AchievementUnlockModal';

export function NotificationBell() {
  const { t } = useI18n();
  const {
    isLoading,
    incomingRequests,
    resolvedRequests,
    unreadConversations,
    pendingChallenges,
    acceptedChallenges,
    resolvedChallenges,
    removedFromFriends,
    currentUserId,
    totalCount,
    actionLoadingId,
    challengeActionLoadingId,
    currentAchievement,
    dismissAchievement,
    load,
    dismissAllResolved,
    dismissOne,
    dismissAcceptedChallenge,
    dismissAllAcceptedChallenges,
    dismissChallenge,
    dismissAllChallenges,
    dismissRemovedFromFriends,
    dismissAllRemovedFromFriends,
    handleAccept,
    handleReject,
    handleAcceptChallenge,
    handleDeclineChallenge,
    navigateToChat,
  } = useNotifications();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = Boolean(anchorEl);

  function handleOpen(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
    void load();
  }

  function handleClose() {
    if (isOpen) {
      dismissAllResolved();
      dismissAllChallenges();
      dismissAllAcceptedChallenges();
      dismissAllRemovedFromFriends();
    }
    setAnchorEl(null);
  }

  function handleOpenChat(conversationId: number) {
    handleClose();
    navigateToChat(conversationId);
  }

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Box>
        <IconButton
          ref={buttonRef}
          onClick={handleOpen}
          size="small"
          sx={{
            width: 40,
            height: 40,
            color: isOpen ? 'primary.main' : 'text.secondary',
            bgcolor: isOpen ? 'primary.light' : 'transparent',
            transition: 'all 0.2s ease',
            '&:hover': {
              bgcolor: 'primary.light',
              color: 'primary.main',
            },
          }}
        >
          <Badge
            badgeContent={totalCount}
            color="primary"
            max={9}
            sx={{
              '& .MuiBadge-badge': {
                fontSize: '10px',
                minWidth: 16,
                height: 16,
                padding: '0 4px',
              },
            }}
          >
            <NotificationsRoundedIcon fontSize="small" />
          </Badge>
        </IconButton>

        <NotificationsPopover
          isOpen={isOpen}
          anchorEl={anchorEl}
          isLoading={isLoading}
          totalCount={totalCount}
          actionLoadingId={actionLoadingId}
          challengeActionLoadingId={challengeActionLoadingId}
          currentUserId={currentUserId}
          incomingRequests={incomingRequests}
          resolvedRequests={resolvedRequests}
          unreadConversations={unreadConversations}
          pendingChallenges={pendingChallenges}
          acceptedChallenges={acceptedChallenges}
          resolvedChallenges={resolvedChallenges}
          removedFromFriends={removedFromFriends}
          labels={{
            notifications: t('notifications'),
            noNotifications: t('noNotifications'),
            friendsSection: t('friendsSection'),
            friendRequestAccepted: t('friendRequestAccepted'),
            friendRequestRejected: t('friendRequestRejected'),
            unreadMessages: t('unreadMessages'),
            challengesSection: t('challengesTitle'),
            challengeAcceptedByLabel: t('challengeAcceptedByLabel'),
            challengeInvitedYou: t('challengeInvitedYou'),
            challengeWon: t('challengeWon'),
            challengeLost: t('challengeLost'),
            challengeDeclined: t('challengeDeclined'),
            removedYouLabel: t('removedYouLabel'),
          }}
          onAccept={handleAccept}
          onReject={handleReject}
          onDismissResolved={dismissOne}
          onOpenChat={handleOpenChat}
          onAcceptChallenge={handleAcceptChallenge}
          onDeclineChallenge={handleDeclineChallenge}
          onDismissAcceptedChallenge={dismissAcceptedChallenge}
          onDismissChallenge={dismissChallenge}
          onDismissRemovedFromFriends={dismissRemovedFromFriends}
        />

        <AchievementUnlockModal
          achievement={currentAchievement}
          onClose={dismissAchievement}
        />
      </Box>
    </ClickAwayListener>
  );
}