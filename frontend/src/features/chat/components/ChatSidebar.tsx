import { Box, Button, Card, CardContent, TextField, Typography } from '@mui/material';
import PersonSearchRoundedIcon from '@mui/icons-material/PersonSearchRounded';
import { CARD_BORDER_RADIUS, PANEL_BOX_SHADOW } from '../../../shared/theme/app-theme';
import { ChatListItemCard } from './ChatListItemCard';

export type ChatSidebarItem = {
  userId: number;
  name: string;
  nickname: string;
  conversationId: number | null;
  lastMessageText: string | null;
  lastMessageCreatedAt: string | null;
  unreadCount: number;
  isFriend: boolean;
};

type ChatSidebarProps = {
  title: string;
  searchPlaceholder: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
  loadingText: string;
  emptyText: string;
  noResultsText: string;
  findFriendsLabel: string;
  items: ChatSidebarItem[];
  selectedConversationId: number | null;
  onSelectItem: (item: ChatSidebarItem) => void | Promise<void>;
  onFindFriends: () => void;
};

export function ChatSidebar({
  title,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  isLoading,
  loadingText,
  emptyText,
  noResultsText,
  findFriendsLabel,
  items,
  selectedConversationId,
  onSelectItem,
  onFindFriends,
}: ChatSidebarProps) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: CARD_BORDER_RADIUS.md,
        boxShadow: PANEL_BOX_SHADOW,
        border: '1px solid',
        borderColor: 'divider',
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
          xs: selectedConversationId ? 'none' : 'block',
          md: 'block',
        },
      }}
    >
      <CardContent
        sx={{
          p: 3,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography variant="h4" sx={{ mb: 2 }}>
          {title}
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: '999px',
              bgcolor: 'background.default',
            },
          }}
        />

        {isLoading ? (
          <Typography color="text.secondary">{loadingText}</Typography>
        ) : null}

        {!isLoading && items.length === 0 ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
            <Typography color="text.secondary">
              {searchValue.trim() ? noResultsText : emptyText}
            </Typography>

            <Button
              variant="outlined"
              size="small"
              startIcon={<PersonSearchRoundedIcon />}
              onClick={onFindFriends}
              sx={{ alignSelf: 'flex-start' }}
            >
              {findFriendsLabel}
            </Button>
          </Box>
        ) : null}

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            minHeight: 0,
            overflowY: 'auto',
            pr: 0.5,
          }}
        >
          {items.map((item) => {
            const isSelected =
              item.conversationId !== null &&
              selectedConversationId === item.conversationId;

            return (
              <ChatListItemCard
                key={item.userId}
                name={item.name}
                nickname={item.nickname}
                lastMessageText={item.lastMessageText || ''}
                lastMessageCreatedAt={
                  item.lastMessageCreatedAt
                    ? new Date(item.lastMessageCreatedAt).toLocaleString()
                    : ''
                }
                isSelected={isSelected}
                unreadCount={item.unreadCount}
                onClick={() => void onSelectItem(item)}
              />
            );
          })}
        </Box>

        {items.length > 0 ? (
          <Button
            variant="text"
            size="small"
            startIcon={<PersonSearchRoundedIcon />}
            onClick={onFindFriends}
            sx={{ mt: 1, alignSelf: 'flex-start', color: 'text.secondary', fontSize: '0.8rem' }}
          >
            {findFriendsLabel}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}