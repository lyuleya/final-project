import { Alert, Box, Card, CardContent, Typography } from '@mui/material';
import { ChatComposer } from '../components/ChatComposer';
import { ChatHeader } from '../components/ChatHeader';
import { ChatMessages } from '../components/ChatMessages';
import { ChatSidebar } from '../components/ChatSidebar';
import { AchievementUnlockModal } from '../../profile/components/achievements/AchievementUnlockModal';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useChatPage } from '../hooks/useChatPage';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW } from '../../../shared/theme/app-theme';

export function ChatPage() {
  const { t } = useI18n();
  const {
    chatListItems,
    messagesWithDateSeparators,
    selectedConversation,
    isLoadingConversations,
    selectedConversationId,
    newMessageText,
    chatSearch,
    isSending,
    errorMessage,
    isLoadingMessages,
    firstUnreadIndex,
    isNotFriend,
    friendRequestSent,
    hasIncomingRequest,
    messagesEndRef,
    messageInputRef,
    setSelectedConversationId,
    setFirstUnreadIndex,
    setNewMessageText,
    setChatSearch,
    handleSendMessage,
    handleSelectChatItem,
    handleAddFriend,
    handleAcceptRequest,
    handleFindFriends,
    currentAchievement,
    dismissAchievement,
  } = useChatPage();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
        gridTemplateRows: { xs: '1fr', md: 'auto' },
        alignItems: 'start',
        gap: 3,
      }}
    >
      <ChatSidebar
        title={t('messagesTitle')}
        searchPlaceholder={t('search')}
        searchValue={chatSearch}
        onSearchChange={setChatSearch}
        isLoading={isLoadingConversations}
        loadingText={t('loading')}
        emptyText={t('startChatWithFriends')}
        noResultsText={t('noSearchResults')}
        findFriendsLabel={t('findFriends')}
        items={chatListItems}
        selectedConversationId={selectedConversationId}
        onSelectItem={handleSelectChatItem}
        onFindFriends={handleFindFriends}
      />

      <Card
        elevation={0}
        sx={{
          borderRadius: CARD_BORDER_RADIUS.lg,
          boxShadow: CARD_BOX_SHADOW,
          height: {
            xs: 'calc(100dvh - 140px)',
            md: 'clamp(580px, 68vh, 700px)',
          },
          minHeight: {
            xs: 'calc(100dvh - 140px)',
            md: 'clamp(580px, 68vh, 700px)',
          },
          maxHeight: {
            xs: 'calc(100dvh - 140px)',
            md: 'clamp(580px, 68vh, 700px)',
          },
          display: {
            xs: selectedConversationId ? 'block' : 'none',
            md: 'block',
          },
        }}
      >
        <CardContent
          sx={{
            p: 3,
            height: '100%',
            display: 'grid',
            gridTemplateRows: 'auto minmax(0, 1fr) auto',
            gap: 2,
            overflow: 'hidden',
          }}
        >
          {!selectedConversation ? (
            <Box
              sx={{
                gridRow: '1 / -1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography color="text.secondary">{t('selectChat')}</Typography>
            </Box>
          ) : (
            <>
              <ChatHeader
                title={selectedConversation.other_user_name}
                subtitle={`@${selectedConversation.other_user_nickname}`}
                hasConversation
                onBack={() => setSelectedConversationId(null)}
              />

              {errorMessage ? (
                <Alert severity="error">{errorMessage}</Alert>
              ) : null}

              <ChatMessages
                key={selectedConversationId}
                isLoading={isLoadingMessages}
                hasSelectedConversation
                emptyText={t('noMessagesYet')}
                newMessagesLabel={t('newMessages')}
                firstUnreadIndex={firstUnreadIndex}
                onUnreadConsumed={() => setFirstUnreadIndex(-1)}
                items={messagesWithDateSeparators}
                messagesEndRef={messagesEndRef}
              />

              <ChatComposer
                value={newMessageText}
                placeholder={t('messageInput')}
                isSending={isSending}
                isNotFriend={isNotFriend}
                friendRequestSent={friendRequestSent}
                hasIncomingRequest={hasIncomingRequest}
                notFriendText={t('notFriendMessage')}
                incomingRequestText={t('incomingRequestExists')}
                addFriendLabel={t('addToFriends')}
                acceptRequestLabel={t('accept')}
                friendRequestSentLabel={t('friendRequestSent')}
                onAddFriend={isNotFriend && !hasIncomingRequest ? handleAddFriend : undefined}
                onAcceptRequest={hasIncomingRequest ? handleAcceptRequest : undefined}
                onChange={setNewMessageText}
                onSend={handleSendMessage}
                inputRef={messageInputRef}
                sendLabel={t('send')}
              />
            </>
          )}
        </CardContent>
      </Card>

      <AchievementUnlockModal
        achievement={currentAchievement}
        onClose={dismissAchievement}
      />
    </Box>
  );
}