import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Box, Fab, Typography } from '@mui/material';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { ChatMessageBubble } from './ChatMessageBubble';

type ChatMessagesItem = {
  id: number;
  text: string;
  createdAt: string;
  isMyMessage: boolean;
  showDateSeparator: boolean;
  dateLabel: string;
};

type ChatMessagesProps = {
  isLoading: boolean;
  hasSelectedConversation: boolean;
  emptyText: string;
  newMessagesLabel: string;
  firstUnreadIndex: number;
  onUnreadConsumed: () => void;
  items: ChatMessagesItem[];
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
};

const BOTTOM_THRESHOLD_PX = 80;

export function ChatMessages({
  isLoading,
  hasSelectedConversation,
  emptyText,
  newMessagesLabel,
  firstUnreadIndex,
  onUnreadConsumed,
  items,
  messagesEndRef,
}: ChatMessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef(true);
  const prevItemsLengthRef = useRef(0);
  const unreadStartRef = useRef<HTMLDivElement | null>(null);
  const scrolledToUnreadRef = useRef(false);

  const [isAtBottom, setIsAtBottom] = useState(true);
  const [lastSeenAtBottom, setLastSeenAtBottom] = useState(0);

  const showScrollButton = !isAtBottom;
  const showSeparator = firstUnreadIndex > 0 && lastSeenAtBottom < items.length;

  const setUnreadStartRef = useCallback((node: HTMLDivElement | null) => {
    unreadStartRef.current = node;
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
  }, []);

  const scrollToUnread = useCallback(() => {
    const container = containerRef.current;
    const target = unreadStartRef.current;
    if (!container || !target) return;
    const targetTop =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop;
    container.scrollTop = targetTop;
  }, []);

  function handleScroll() {
    const el = containerRef.current;
    if (!el) return;

    const atBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD_PX;
    const wasAtBottom = isAtBottomRef.current;

    isAtBottomRef.current = atBottom;
    setIsAtBottom(atBottom);

    if (atBottom) {
      setLastSeenAtBottom(items.length);
      scrolledToUnreadRef.current = false;
      if (firstUnreadIndex > 0) onUnreadConsumed();
    } else if (scrolledToUnreadRef.current) {
      scrolledToUnreadRef.current = false;
    } else if (wasAtBottom) {
      setLastSeenAtBottom(items.length);
    }
  }

  function handleScrollButtonClick() {
    scrollToBottom();
    setLastSeenAtBottom(items.length);
    isAtBottomRef.current = true;
    setIsAtBottom(true);
    if (firstUnreadIndex > 0) onUnreadConsumed();
  }

  useLayoutEffect(() => {
    if (items.length === 0) {
      prevItemsLengthRef.current = 0;
      return;
    }

    const prevLength = prevItemsLengthRef.current;
    prevItemsLengthRef.current = items.length;

    if (prevLength === 0) {
      if (firstUnreadIndex > 0 && unreadStartRef.current) {
        scrolledToUnreadRef.current = true;
        scrollToUnread();
      } else {
        scrollToBottom('instant');
      }
      return;
    }

    if (items.length <= prevLength) return;

    if (isAtBottomRef.current) {
      scrollToBottom('smooth');
    }
  }, [items, firstUnreadIndex, scrollToBottom, scrollToUnread]);

  return (
    <Box sx={{ position: 'relative', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <Box
        ref={containerRef}
        onScroll={handleScroll}
        sx={{
          minHeight: 0,
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          overflowY: 'auto',
          pr: 1,
        }}
      >
        {!isLoading && hasSelectedConversation && items.length === 0 ? (
          <Typography color="text.secondary">{emptyText}</Typography>
        ) : null}

        {items.map((item, index) => (
          <Box
            key={item.id}
            ref={index === firstUnreadIndex ? setUnreadStartRef : undefined}
          >
            {item.showDateSeparator ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ px: 1.5, py: 0.5, borderRadius: '999px', bgcolor: 'background.default' }}
                >
                  {item.dateLabel}
                </Typography>
              </Box>
            ) : null}

            {index === firstUnreadIndex && showSeparator ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, my: 2 }}>
                <Box sx={{ flexGrow: 1, height: '1px', bgcolor: 'primary.light' }} />
                <Typography
                  variant="caption"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {newMessagesLabel}
                </Typography>
                <Box sx={{ flexGrow: 1, height: '1px', bgcolor: 'primary.light' }} />
              </Box>
            ) : null}

            <ChatMessageBubble
              text={item.text}
              createdAt={item.createdAt}
              isMyMessage={item.isMyMessage}
            />
          </Box>
        ))}

        <div ref={messagesEndRef} style={{ height: 0 }} />
      </Box>

      {showScrollButton ? (
        <Box
          sx={{
            position: 'absolute',
            bottom: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1,
          }}
        >
          <Fab
            size="small"
            color="primary"
            onClick={handleScrollButtonClick}
            aria-label="Scroll to bottom"
            sx={{ boxShadow: '0 4px 16px rgba(130, 72, 128, 0.28)' }}
          >
            <KeyboardArrowDownRoundedIcon />
          </Fab>
        </Box>
      ) : null}
    </Box>
  );
}