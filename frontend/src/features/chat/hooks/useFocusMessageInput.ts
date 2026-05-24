import { useEffect } from 'react';

type UseFocusMessageInputParams = {
  selectedConversationId: number | null;
  messageInputRef: React.RefObject<HTMLInputElement | null>;
};

export function useFocusMessageInput({
  selectedConversationId,
  messageInputRef,
}: UseFocusMessageInputParams): void {
  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      messageInputRef.current?.focus();
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [selectedConversationId, messageInputRef]);
}