import { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import { ChatEmojiPickerButton } from './ChatEmojiPickerButton';

type ChatComposerProps = {
  value: string;
  placeholder: string;
  isSending: boolean;
  isNotFriend: boolean;
  friendRequestSent: boolean;
  hasIncomingRequest: boolean;
  notFriendText: string;
  incomingRequestText: string;
  addFriendLabel: string;
  acceptRequestLabel: string;
  friendRequestSentLabel: string;
  onChange: (value: string) => void;
  onSend: () => void | Promise<void>;
  onAddFriend?: () => Promise<void>;
  onAcceptRequest?: () => Promise<void>;
  inputRef: React.RefObject<HTMLInputElement | null>;
  sendLabel: string;
};

export function ChatComposer({
  value,
  placeholder,
  isSending,
  isNotFriend,
  friendRequestSent,
  hasIncomingRequest,
  notFriendText,
  addFriendLabel,
  acceptRequestLabel,
  friendRequestSentLabel,
  onChange,
  onSend,
  onAddFriend,
  onAcceptRequest,
  inputRef,
  sendLabel,
}: ChatComposerProps) {
  const [isBusy, setIsBusy] = useState(false);

  async function handleAction(action?: () => Promise<void>) {
    if (!action) return;
    try {
      setIsBusy(true);
      await action();
    } finally {
      setIsBusy(false);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Enter' || event.shiftKey) return;
    event.preventDefault();
    if (isNotFriend || isSending || !value.trim()) return;
    void onSend();
  }

  if (isNotFriend) {
    if (hasIncomingRequest) {
      return (
        <Box sx={notFriendBoxSx}>
          <Typography variant="body2" color="text.secondary" sx={notFriendTextSx}>
            {notFriendText}
          </Typography>

          <Button
            variant="contained"
            size="small"
            startIcon={<CheckRoundedIcon />}
            onClick={() => void handleAction(onAcceptRequest)}
            disabled={isBusy}
          >
            {acceptRequestLabel}
          </Button>
        </Box>
      );
    }

    if (friendRequestSent) {
      return (
        <Box sx={notFriendBoxSx}>
          <Typography variant="body2" color="text.secondary" sx={notFriendTextSx}>
            {notFriendText}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {friendRequestSentLabel}
          </Typography>
        </Box>
      );
    }

    return (
      <Box sx={notFriendBoxSx}>
        <Typography variant="body2" color="text.secondary" sx={notFriendTextSx}>
          {notFriendText}
        </Typography>

        <Button
          variant="outlined"
          size="small"
          startIcon={<PersonAddRoundedIcon />}
          onClick={() => void handleAction(onAddFriend)}
          disabled={isBusy}
        >
          {addFriendLabel}
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '44px 1fr 48px',
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <ChatEmojiPickerButton
          value={value}
          isDisabled={false}
          inputRef={inputRef}
          onChange={onChange}
        />

        <TextField
          fullWidth
          multiline
          minRows={1}
          maxRows={3}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          inputRef={inputRef}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '999px',
              bgcolor: '#F8F8F8',
              minHeight: 48,
              alignItems: 'center',
              px: 1,
            },
          }}
        />

        <Button
          type="button"
          variant="contained"
          onClick={() => void onSend()}
          disabled={isSending || !value.trim()}
          aria-label={sendLabel}
          sx={{ width: 48, minWidth: 48, height: 48, p: 0, borderRadius: '50%' }}
        >
          <ArrowUpwardRoundedIcon />
        </Button>
      </Box>
    </Box>
  );
}

const notFriendBoxSx = {
  pt: 2,
  borderTop: '1px solid',
  borderColor: 'divider',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 1.5,
  minHeight: 80,
  justifyContent: 'center',
} as const;

const notFriendTextSx = {
  textAlign: 'center',
  px: 2,
} as const;