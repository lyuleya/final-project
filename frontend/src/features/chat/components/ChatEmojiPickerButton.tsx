import { useEffect, useRef, useState, type RefObject } from 'react';
import { IconButton, Popover } from '@mui/material';
import SentimentSatisfiedAltRoundedIcon from '@mui/icons-material/SentimentSatisfiedAltRounded';
import EmojiPicker, { EmojiStyle, Theme, type EmojiClickData } from 'emoji-picker-react';

type ChatEmojiPickerButtonProps = {
  value: string;
  isDisabled: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
};

export function ChatEmojiPickerButton({
  value,
  isDisabled,
  inputRef,
  onChange,
}: ChatEmojiPickerButtonProps) {
  const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(
    null,
  );

  const latestValueRef = useRef(value);

  const isOpen = Boolean(anchorElement);

  useEffect(() => {
    latestValueRef.current = value;
  }, [value]);

  function handleTogglePicker(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorElement((currentElement) =>
      currentElement ? null : event.currentTarget,
    );
  }

  function handleClosePicker() {
    setAnchorElement(null);
  }

  function handleEmojiClick(emojiData: EmojiClickData) {
    const nextValue = `${latestValueRef.current}${emojiData.emoji}`;

    onChange(nextValue);

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  }

  return (
    <>
      <IconButton
        type="button"
        onClick={handleTogglePicker}
        disabled={isDisabled}
        aria-label="Open emoji picker"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        sx={{
          width: 44,
          height: 44,
          bgcolor: isOpen ? 'primary.light' : 'background.default',
          color: isOpen ? 'primary.main' : 'text.secondary',
          transition: 'all 0.25s ease',
          '&:hover': {
            bgcolor: 'primary.light',
            color: 'primary.main',
          },
        }}
      >
        <SentimentSatisfiedAltRoundedIcon />
      </IconButton>

      <Popover
        open={isOpen}
        anchorEl={anchorElement}
        onClose={handleClosePicker}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
            },
          },
        }}
      >
        <EmojiPicker
          theme={Theme.LIGHT}
          emojiStyle={EmojiStyle.NATIVE}
          width={320}
          height={380}
          searchPlaceholder="Search emoji"
          lazyLoadEmojis
          onEmojiClick={handleEmojiClick}
        />
      </Popover>
    </>
  );
}