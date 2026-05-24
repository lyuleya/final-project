import { RemovedFromFriendsNotificationItem } from './RemovedFromFriendsNotificationItem';
import { Box, CircularProgress, Divider, Paper, Popper, Typography } from '@mui/material';
import { ChallengeAcceptedNotificationItem } from './ChallengeAcceptedNotificationItem';
import { ChallengeInvitationNotificationItem } from './ChallengeInvitationNotificationItem';
import { ChallengeResolvedNotificationItem } from './ChallengeResolvedNotificationItem';
import { IncomingRequestNotificationItem } from './IncomingRequestNotificationItem';
import { NotificationEmptyState } from './NotificationEmptyState';
import { NotificationSectionLabel } from './NotificationSectionLabel';
import { ResolvedRequestNotificationItem } from './ResolvedRequestNotificationItem';
import { UnreadConversationNotificationItem } from './UnreadConversationNotificationItem';
import type { OutgoingRequest, RemovedFromFriendsNotification } from '../hooks/useNotifications';
import type { Conversation } from '../../../features/chat/types/chat.types';
import type { FriendshipRequest } from '../../../features/friends/types/friendship.types';
import type { ChallengeDuel } from '../../../features/challenges/types/challenges.types';

type NotificationsPopoverProps = {
  isOpen: boolean;
  anchorEl: HTMLElement | null;
  isLoading: boolean;
  totalCount: number;
  actionLoadingId: number | null;
  challengeActionLoadingId: number | null;
  currentUserId: number | null;
  incomingRequests: FriendshipRequest[];
  resolvedRequests: OutgoingRequest[];
  unreadConversations: Conversation[];
  pendingChallenges: ChallengeDuel[];
  acceptedChallenges: ChallengeDuel[];
  resolvedChallenges: ChallengeDuel[];
  removedFromFriends: RemovedFromFriendsNotification[];
  labels: {
    notifications: string;
    noNotifications: string;
    friendsSection: string;
    friendRequestAccepted: string;
    friendRequestRejected: string;
    unreadMessages: string;
    challengesSection: string;
    challengeAcceptedByLabel: string;
    challengeInvitedYou: string;
    challengeWon: string;
    challengeLost: string;
    challengeDeclined: string;
    removedYouLabel: string;
  };
  onAccept: (requestId: number) => void | Promise<void>;
  onReject: (requestId: number) => void | Promise<void>;
  onDismissResolved: (requestId: number) => void;
  onOpenChat: (conversationId: number) => void;
  onAcceptChallenge: (duelId: number) => void | Promise<void>;
  onDeclineChallenge: (duelId: number) => void | Promise<void>;
  onDismissAcceptedChallenge: (duelId: number) => void;
  onDismissChallenge: (duelId: number) => void;
  onDismissRemovedFromFriends: (id: string) => void;
};

export function NotificationsPopover({
  isOpen,
  anchorEl,
  isLoading,
  totalCount,
  actionLoadingId,
  challengeActionLoadingId,
  currentUserId,
  incomingRequests,
  resolvedRequests,
  unreadConversations,
  pendingChallenges,
  acceptedChallenges,
  resolvedChallenges,
  removedFromFriends,
  labels,
  onAccept,
  onReject,
  onDismissResolved,
  onOpenChat,
  onAcceptChallenge,
  onDeclineChallenge,
  onDismissAcceptedChallenge,
  onDismissChallenge,
  onDismissRemovedFromFriends,
}: NotificationsPopoverProps) {
  return (
    <Popper
      open={isOpen}
      anchorEl={anchorEl}
      placement="bottom-end"
      modifiers={[{ name: 'offset', options: { offset: [0, 8] } }]}
      sx={{ zIndex: 1400 }}
    >
      <Paper
        elevation={0}
        sx={{
          width: 360,
          maxHeight: 480,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '20px',
          border: '1px solid',
          borderColor: 'grey.200',
          boxShadow: '0 20px 48px rgba(26,26,26,0.12)',
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 15 }}>
            {labels.notifications}
          </Typography>
          {isLoading ? <CircularProgress size={14} /> : null}
        </Box>

        <Divider />

        <Box sx={{ overflowY: 'auto', flexGrow: 1 }}>
          {totalCount === 0 && !isLoading ? (
            <NotificationEmptyState message={labels.noNotifications} />
          ) : null}

          {acceptedChallenges.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.challengesSection} />
              {acceptedChallenges.map((duel) => (
                <ChallengeAcceptedNotificationItem
                  key={duel.id}
                  duel={duel}
                  acceptedByLabel={labels.challengeAcceptedByLabel}
                  onDismiss={onDismissAcceptedChallenge}
                />
              ))}
            </>
          ) : null}

          {pendingChallenges.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.challengesSection} />
              {pendingChallenges.map((duel) => (
                <ChallengeInvitationNotificationItem
                  key={duel.id}
                  duel={duel}
                  invitedYouLabel={labels.challengeInvitedYou}
                  acceptLabel={labels.friendRequestAccepted}
                  declineLabel={labels.friendRequestRejected}
                  actionLoadingId={challengeActionLoadingId}
                  onAccept={onAcceptChallenge}
                  onDecline={onDeclineChallenge}
                />
              ))}
            </>
          ) : null}

          {resolvedChallenges.length > 0 && currentUserId ? (
            <>
              <NotificationSectionLabel label={labels.challengesSection} />
              {resolvedChallenges.map((duel) => (
                <ChallengeResolvedNotificationItem
                  key={duel.id}
                  duel={duel}
                  currentUserId={currentUserId}
                  wonLabel={labels.challengeWon}
                  lostLabel={labels.challengeLost}
                  declinedLabel={labels.challengeDeclined}
                  onDismiss={onDismissChallenge}
                />
              ))}
            </>
          ) : null}

          {incomingRequests.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.friendsSection} />
              {incomingRequests.map((request) => (
                <IncomingRequestNotificationItem
                  key={request.id}
                  request={request}
                  actionLoadingId={actionLoadingId}
                  onAccept={onAccept}
                  onReject={onReject}
                />
              ))}
            </>
          ) : null}

          {resolvedRequests.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.friendsSection} />
              {resolvedRequests.map((request) => (
                <ResolvedRequestNotificationItem
                  key={request.id}
                  request={request}
                  acceptedLabel={labels.friendRequestAccepted}
                  rejectedLabel={labels.friendRequestRejected}
                  onDismiss={onDismissResolved}
                />
              ))}
            </>
          ) : null}

          {removedFromFriends.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.friendsSection} />
              {removedFromFriends.map((notification) => (
                <RemovedFromFriendsNotificationItem
                  key={notification.id}
                  notification={notification}
                  removedYouLabel={labels.removedYouLabel}
                  onDismiss={onDismissRemovedFromFriends}
                />
              ))}
            </>
          ) : null}

          {unreadConversations.length > 0 ? (
            <>
              <NotificationSectionLabel label={labels.unreadMessages} />
              {unreadConversations.map((conversation) => (
                <UnreadConversationNotificationItem
                  key={conversation.id}
                  conversation={conversation}
                  onOpenChat={onOpenChat}
                />
              ))}
            </>
          ) : null}
        </Box>
      </Paper>
    </Popper>
  );
}