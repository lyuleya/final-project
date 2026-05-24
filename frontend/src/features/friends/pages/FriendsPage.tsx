import { Alert, Box, Snackbar } from '@mui/material';
import { FriendCard } from '../components/FriendCard';
import { FindFriendsPanel } from '../components/FindFriendsPanel';
import { FriendRequestCard } from '../components/FriendRequestCard';
import { FriendsEmptyState } from '../components/FriendsEmptyState';
import { FriendsHero } from '../components/FriendsHero';
import { FriendsTabs } from '../components/FriendsTabs';
import { SentRequestCard } from '../components/SentRequestCard';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useFriendsPage } from '../hooks/useFriendsPage';

export function FriendsPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const {
    activeTab,
    friends,
    incomingRequests,
    outgoingRequests,
    searchResults,
    findFriendsSearch,
    isLoading,
    isSearching,
    processingRequestId,
    sendingToUserId,
    removingFriendId,
    errorMessage,
    successMessage,
    setFindFriendsSearch,
    handleOpenChat,
    handleRemoveFriend,
    handleAcceptRequest,
    handleRejectRequest,
    handleSendFriendRequest,
    handleTabChange,
    handleCloseSuccess,
    handleCloseError,
  } = useFriendsPage();

  function renderActiveTabContent() {
    if (isLoading) {
      return <FriendsEmptyState title={t('loading')} />;
    }

    if (activeTab === 'all') {
      if (friends.length === 0) {
        return (
          <FriendsEmptyState
            title={t('noFriends')}
            actionLabel={t('findFriends')}
            onAction={() => handleTabChange('find')}
          />
        );
      }

      return (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {friends.map((friend) => (
            <FriendCard
              key={friend.id}
              name={friend.name}
              nickname={friend.nickname}
              messageLabel={t('goToChat')}
              challengeLabel={t('challengeFriend')}
              removeLabel={
                removingFriendId === friend.id ? t('loading') : t('removeFriend')
              }
              onMessage={() => void handleOpenChat(friend.id)}
              onChallenge={() => navigate('/challenges?opponent=' + friend.id)}
              onRemove={() => void handleRemoveFriend(friend.id)}
            />
          ))}
        </Box>
      );
    }

    if (activeTab === 'incoming') {
      if (incomingRequests.length === 0) {
        return <FriendsEmptyState title={t('noIncomingRequests')} />;
      }

      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {incomingRequests.map((request) => (
            <FriendRequestCard
              key={request.id}
              name={request.requester_name}
              nickname={request.requester_nickname}
              createdAt={request.created_at}
              acceptLabel={t('accept')}
              rejectLabel={t('reject')}
              isProcessing={processingRequestId === request.id}
              onAccept={() => void handleAcceptRequest(request.id)}
              onReject={() => void handleRejectRequest(request.id)}
            />
          ))}
        </Box>
      );
    }

    if (activeTab === 'outgoing') {
      const pendingRequests = outgoingRequests.filter((r) => r.status === 'pending');

      if (pendingRequests.length === 0) {
        return (
          <FriendsEmptyState
            title={t('noOutgoingRequests')}
            actionLabel={t('findFriends')}
            onAction={() => handleTabChange('find')}
          />
        );
      }

      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {pendingRequests.map((request) => (
            <SentRequestCard
              key={request.id}
              name={request.addressee_name || ''}
              nickname={request.addressee_nickname || ''}
              createdAt={request.created_at}
              pendingLabel={t('requestAlreadySent')}
            />
          ))}
        </Box>
      );
    }

    return (
      <FindFriendsPanel
        searchValue={findFriendsSearch}
        searchPlaceholder={t('searchByNicknamePlaceholder')}
        emptyText={t('searchUsersEmpty')}
        noResultsText={t('searchUsersEmpty')}
        addFriendLabel={t('addToFriends')}
        alreadyFriendsLabel={t('alreadyFriends')}
        requestSentLabel={t('requestAlreadySent')}
        incomingRequestLabel={t('incomingRequestExists')}
        results={searchResults}
        isSearching={isSearching}
        sendingToUserId={sendingToUserId}
        onSearchChange={setFindFriendsSearch}
        onSendRequest={(userId) => void handleSendFriendRequest(userId)}
      />
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <FriendsHero
        title={t('friendsSection')}
        subtitle={t('connectionsSubtitle')}
      />

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={3000}
        onClose={handleCloseSuccess}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={handleCloseSuccess}
          sx={{ borderRadius: '14px' }}
        >
          {successMessage}
        </Alert>
      </Snackbar>

      <Snackbar
        open={Boolean(errorMessage)}
        autoHideDuration={4000}
        onClose={handleCloseError}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={handleCloseError}
          sx={{ borderRadius: '14px' }}
        >
          {errorMessage}
        </Alert>
      </Snackbar>

      <FriendsTabs
        activeTab={activeTab}
        incomingRequestsCount={incomingRequests.length}
        outgoingPendingCount={outgoingRequests.filter((r) => r.status === 'pending').length}
        labels={{
          all: t('friendsSection'),
          incoming: t('incomingRequestsSection'),
          outgoing: t('outgoingRequestsSection'),
          find: t('friendsSearchSection'),
        }}
        onTabChange={handleTabChange}
      />

      {renderActiveTabContent()}
    </Box>
  );
}