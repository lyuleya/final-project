import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  getConversationMessages,
  getMyConversations,
  getOrCreateDirectConversation,
  markConversationAsRead,
  sendMessage,
} from '../api/chat.api';
import {
  acceptFriendRequest,
  getFriends,
  getIncomingFriendRequests,
  getOutgoingFriendRequests,
  sendFriendRequest,
} from '../../friends/api/friendships.api';
import { useAuth } from '../../auth/hooks/useAuth';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useAchievementQueue } from '../../profile/hooks/useAchievementQueue';
import { useChatSocketSubscriptions } from './useChatSocketSubscriptions';
import { useFocusMessageInput } from './useFocusMessageInput';
import {
  buildChatListItems,
  createFriendIds,
  createIncomingRequestMap,
  createPendingRequestUserIds,
  getErrorMessage,
  getNewAchievements,
  mapMessagesToListItems,
} from '../utils/chat-page.utils';
import type { ChatSidebarItem } from '../components/ChatSidebar';
import type { PublicUser } from '../../auth/types/auth.types';
import type { Conversation, Message } from '../types/chat.types';

export function useChatPage() {
  const { user } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const conversationsRef = useRef<Conversation[]>([]);
  conversationsRef.current = conversations;

  const [firstUnreadIndex, setFirstUnreadIndex] = useState(-1);
  const [selectedConversationId, setSelectedConversationId] = useState<
    number | null
  >(null);

  const selectedConversationIdRef = useRef<number | null>(null);
  selectedConversationIdRef.current = selectedConversationId;

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessageText, setNewMessageText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoadingConversations, setIsLoadingConversations] = useState(true);
  const isFirstConversationsLoadRef = useRef(true);

  const [loadedForConversationId, setLoadedForConversationId] = useState<
    number | null
  >(null);

  const isLoadingMessages =
    selectedConversationId !== null &&
    selectedConversationId !== loadedForConversationId;

  const [isSending, setIsSending] = useState(false);
  const [friends, setFriends] = useState<PublicUser[]>([]);
  const [chatSearch, setChatSearch] = useState('');
  const [friendIds, setFriendIds] = useState<Set<number>>(new Set());
  const [pendingRequestUserIds, setPendingRequestUserIds] = useState<
    Set<number>
  >(new Set());
  const [incomingRequestMap, setIncomingRequestMap] = useState<
    Map<number, number>
  >(new Map());

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messageInputRef = useRef<HTMLInputElement | null>(null);

  const {
    current: currentAchievement,
    enqueue,
    dismiss: dismissAchievement,
  } = useAchievementQueue();

  const loadConversations = useCallback(
    async (preferredConversationId?: number) => {
      const isFirstLoad = isFirstConversationsLoadRef.current;

      isFirstConversationsLoadRef.current = false;

      try {
        if (isFirstLoad) {
          setIsLoadingConversations(true);
        }

        setErrorMessage('');

        const [
          conversationsData,
          friendsData,
          outgoingRequestsData,
          incomingRequestsData,
        ] = await Promise.all([
          getMyConversations(),
          getFriends(),
          getOutgoingFriendRequests(),
          getIncomingFriendRequests(),
        ]);

        setIncomingRequestMap(createIncomingRequestMap(incomingRequestsData));
        setConversations(conversationsData);
        setFriends(friendsData);
        setFriendIds(createFriendIds(friendsData));
        setPendingRequestUserIds(
          createPendingRequestUserIds(outgoingRequestsData),
        );

        if (conversationsData.length === 0) {
          setSelectedConversationId(null);
          return;
        }

        const conversationIdFromQuery = Number(
          searchParams.get('conversationId'),
        );

        const queryTarget =
          Number.isInteger(conversationIdFromQuery) &&
            conversationIdFromQuery > 0
            ? conversationIdFromQuery
            : null;

        if (
          queryTarget &&
          conversationsData.some((conversation) => {
            return conversation.id === queryTarget;
          })
        ) {
          setSelectedConversationId(queryTarget);
          return;
        }

        if (
          preferredConversationId &&
          conversationsData.some((conversation) => {
            return conversation.id === preferredConversationId;
          })
        ) {
          setSelectedConversationId(preferredConversationId);
          return;
        }

        const existingConversationId = selectedConversationIdRef.current;

        if (
          existingConversationId &&
          conversationsData.some((conversation) => {
            return conversation.id === existingConversationId;
          })
        ) {
          setSelectedConversationId(existingConversationId);
          return;
        }

        setSelectedConversationId(conversationsData[0].id);
      } catch (error) {
        setErrorMessage(getErrorMessage(error, t('error')));
      } finally {
        if (isFirstLoad) {
          setIsLoadingConversations(false);
        }
      }
    },
    [searchParams, t],
  );

  useEffect(() => {
    void loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    async function loadMessages() {
      if (!selectedConversationId) {
        setMessages([]);
        setLoadedForConversationId(null);
        return;
      }

      const conversationId = selectedConversationId;

      setMessages([]);
      setFirstUnreadIndex(-1);

      const unreadAtOpen = Number(
        conversationsRef.current.find((conversation) => {
          return conversation.id === conversationId;
        })?.unread_count ?? 0,
      );

      try {
        setErrorMessage('');

        const messagesData = await getConversationMessages(conversationId);

        if (conversationId !== selectedConversationIdRef.current) {
          return;
        }

        const computedFirstUnreadIndex =
          unreadAtOpen > 0 && messagesData.length > unreadAtOpen
            ? messagesData.length - unreadAtOpen
            : -1;

        setFirstUnreadIndex(computedFirstUnreadIndex);
        setMessages(messagesData);

        await markConversationAsRead(conversationId);
        void loadConversations();
      } catch (error) {
        setErrorMessage(getErrorMessage(error, t('error')));
      } finally {
        if (conversationId === selectedConversationIdRef.current) {
          setLoadedForConversationId(conversationId);
        }
      }
    }

    void loadMessages();
  }, [selectedConversationId, loadConversations, t]);

  useChatSocketSubscriptions({
    selectedConversationId,
    currentUserId: user?.id,
    loadConversations,
    setFriends,
    setFriendIds,
    setMessages,
    setPendingRequestUserIds,
    setIncomingRequestMap,
  });

  useFocusMessageInput({
    selectedConversationId,
    messageInputRef,
  });

  const chatListItems = useMemo<ChatSidebarItem[]>(() => {
    return buildChatListItems({
      conversations,
      friends,
      friendIds,
      searchValue: chatSearch,
    });
  }, [conversations, friends, friendIds, chatSearch]);

  useEffect(() => {
    if (!selectedConversationId) {
      return;
    }

    const stillExists = chatListItems.some((chatListItem) => {
      return chatListItem.conversationId === selectedConversationId;
    });

    if (!stillExists) {
      setSelectedConversationId(null);
    }
  }, [chatListItems, selectedConversationId]);

  const messagesWithDateSeparators = useMemo(() => {
    return mapMessagesToListItems(messages, user?.id);
  }, [messages, user?.id]);

  const selectedConversation = useMemo(() => {
    return conversations.find((conversation) => {
      return conversation.id === selectedConversationId;
    });
  }, [conversations, selectedConversationId]);

  const isNotFriend = useMemo(() => {
    if (!selectedConversation) {
      return false;
    }

    return !friendIds.has(selectedConversation.other_user_id);
  }, [selectedConversation, friendIds]);

  const friendRequestSent = useMemo(() => {
    if (!selectedConversation) {
      return false;
    }

    return pendingRequestUserIds.has(selectedConversation.other_user_id);
  }, [selectedConversation, pendingRequestUserIds]);

  const hasIncomingRequest = useMemo(() => {
    if (!selectedConversation) {
      return false;
    }

    return incomingRequestMap.has(selectedConversation.other_user_id);
  }, [selectedConversation, incomingRequestMap]);

  async function handleSendMessage() {
    if (!selectedConversationId || !newMessageText.trim()) {
      return;
    }

    try {
      setIsSending(true);
      setErrorMessage('');

      const result = await sendMessage(selectedConversationId, newMessageText);

      setNewMessageText('');
      await loadConversations();

      const newAchievements = getNewAchievements(result.newAchievements);

      if (newAchievements.length > 0) {
        enqueue(newAchievements);
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error, t('error')));
    } finally {
      setIsSending(false);
    }
  }

  async function handleStartConversation(friendUserId: number) {
    try {
      setErrorMessage('');

      const conversation = await getOrCreateDirectConversation(friendUserId);

      await loadConversations(conversation.id);
    } catch (error) {
      setErrorMessage(getErrorMessage(error, t('error')));
    }
  }

  async function handleSelectChatItem(chatListItem: ChatSidebarItem) {
    if (chatListItem.conversationId) {
      navigate(`/chat?conversationId=${chatListItem.conversationId}`);
      await loadConversations(chatListItem.conversationId);
      return;
    }

    await handleStartConversation(chatListItem.userId);
  }

  async function handleAddFriend() {
    if (!selectedConversation) {
      return;
    }

    const targetUserId = selectedConversation.other_user_id;

    try {
      setErrorMessage('');

      await sendFriendRequest(targetUserId);

      setPendingRequestUserIds((previousUserIds) => {
        return new Set([...previousUserIds, targetUserId]);
      });
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.toLowerCase().includes('incoming')
      ) {
        setIncomingRequestMap((previousRequestMap) => {
          return new Map([...previousRequestMap, [targetUserId, -1]]);
        });

        return;
      }

      if (
        error instanceof Error &&
        error.message.toLowerCase().includes('already')
      ) {
        setPendingRequestUserIds((previousUserIds) => {
          return new Set([...previousUserIds, targetUserId]);
        });

        return;
      }

      setErrorMessage(getErrorMessage(error, t('error')));
    }
  }

  async function handleAcceptRequest() {
    if (!selectedConversation) {
      return;
    }

    const requestId = incomingRequestMap.get(
      selectedConversation.other_user_id,
    );

    if (!requestId || requestId === -1) {
      return;
    }

    try {
      setErrorMessage('');

      await acceptFriendRequest(requestId);
      await loadConversations();
    } catch (error) {
      setErrorMessage(getErrorMessage(error, t('error')));
    }
  }

  function handleFindFriends() {
    navigate('/friends?tab=find');
  }

  return {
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
  };
}