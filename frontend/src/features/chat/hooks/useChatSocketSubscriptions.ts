import { useEffect } from 'react';
import { getIncomingFriendRequests, getOutgoingFriendRequests } from '../../friends/api/friendships.api';
import { markConversationAsRead } from '../api/chat.api';
import { getSocket } from '../socket/socket';
import { createIncomingRequestMap, createPendingRequestUserIds } from '../utils/chat-page.utils';
import type { PublicUser } from '../../auth/types/auth.types';
import type { FriendshipRequest } from '../../friends/types/friendship.types';
import type { Message } from '../types/chat.types';

type UseChatSocketSubscriptionsParams = {
  selectedConversationId: number | null;
  currentUserId?: number;
  loadConversations: () => Promise<void>;
  setFriends: React.Dispatch<React.SetStateAction<PublicUser[]>>;
  setFriendIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setPendingRequestUserIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  setIncomingRequestMap: React.Dispatch<React.SetStateAction<Map<number, number>>>;
};

export function useChatSocketSubscriptions({
  selectedConversationId,
  currentUserId,
  loadConversations,
  setFriends,
  setFriendIds,
  setMessages,
  setPendingRequestUserIds,
  setIncomingRequestMap,
}: UseChatSocketSubscriptionsParams): void {
  useEffect(() => {
    const socket = getSocket();

    function handleFriendshipUpdated({ friends: updatedFriends }: { friends: PublicUser[] }) {
      setFriends(updatedFriends);
      setFriendIds(new Set(updatedFriends.map((friend) => friend.id)));
    }

    async function refreshRequestMaps() {
      try {
        const [outgoing, incoming] = await Promise.all([
          getOutgoingFriendRequests(),
          getIncomingFriendRequests(),
        ]);
        setPendingRequestUserIds(createPendingRequestUserIds(outgoing as FriendshipRequest[]));
        setIncomingRequestMap(createIncomingRequestMap(incoming as FriendshipRequest[]));
      } catch {
        // silent
      }
    }

    socket.on('friendship:updated', handleFriendshipUpdated);
    socket.on('friendship:request_rejected', refreshRequestMaps);
    socket.on('friendship:request_accepted', refreshRequestMaps);
    socket.on('friendship:requests_updated', refreshRequestMaps);

    return () => {
      socket.off('friendship:updated', handleFriendshipUpdated);
      socket.off('friendship:request_rejected', refreshRequestMaps);
      socket.off('friendship:request_accepted', refreshRequestMaps);
      socket.off('friendship:requests_updated', refreshRequestMaps);
    };
  }, [setFriends, setFriendIds, setPendingRequestUserIds, setIncomingRequestMap]);

  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    const socket = getSocket();

    async function handleNewMessage(message: Message) {
      if (message.conversation_id !== selectedConversationId) {
        return;
      }

      setMessages((previousMessages) => {
        const alreadyExists = previousMessages.some((item) => item.id === message.id);

        if (alreadyExists) {
          return previousMessages;
        }

        return [...previousMessages, message];
      });

      await markConversationAsRead(selectedConversationId);
      await loadConversations();
    }

    socket.emit('join_conversation', selectedConversationId);
    socket.on('new_message', handleNewMessage);

    return () => {
      socket.emit('leave_conversation', selectedConversationId);
      socket.off('new_message', handleNewMessage);
    };
  }, [selectedConversationId, loadConversations, setMessages]);

  useEffect(() => {
    const socket = getSocket();

    function handleConversationUpdated() {
      void loadConversations();
    }

    function handleConversationRead({
      readByUserId,
    }: {
      conversationId: number;
      readByUserId: number;
    }) {
      if (readByUserId !== currentUserId) {
        void loadConversations();
      }
    }

    socket.on('conversation_updated', handleConversationUpdated);
    socket.on('conversation_read', handleConversationRead);

    return () => {
      socket.off('conversation_updated', handleConversationUpdated);
      socket.off('conversation_read', handleConversationRead);
    };
  }, [loadConversations, currentUserId]);
}
