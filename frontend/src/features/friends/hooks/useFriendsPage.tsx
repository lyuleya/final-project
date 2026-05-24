import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getOrCreateDirectConversation } from '../../chat/api/chat.api';
import {
  acceptFriendRequest,
  getFriends,
  getIncomingFriendRequests,
  getOutgoingFriendRequests,
  rejectFriendRequest,
  removeFriend,
  sendFriendRequest,
} from '../api/friendships.api';
import { searchUsers } from '../../profile/api/users.api';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useAchievementQueue } from '../../profile/hooks/useAchievementQueue';
import { getSocket } from '../../chat/socket/socket';
import type { FriendsTab } from '../components/FriendsTabs';
import type { PublicUser, SearchUserResult } from '../../auth/types/auth.types';
import type { FriendshipRequest } from '../types/friendship.types';
import type { AchievementDto } from '../../profile/types/achievements.types';

export function useFriendsPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialTab =
    (['all', 'incoming', 'outgoing', 'find'] as FriendsTab[]).find(
      (tab) => tab === searchParams.get('tab'),
    ) ?? 'all';

  const [activeTab, setActiveTab] = useState<FriendsTab>(initialTab);
  const [friends, setFriends] = useState<PublicUser[]>([]);
  const [incomingRequests, setIncomingRequests] = useState<FriendshipRequest[]>([]);
  const [outgoingRequests, setOutgoingRequests] = useState<FriendshipRequest[]>([]);
  const [searchResults, setSearchResults] = useState<SearchUserResult[]>([]);
  const [findFriendsSearch, setFindFriendsSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [processingRequestId, setProcessingRequestId] = useState<number | null>(null);
  const [sendingToUserId, setSendingToUserId] = useState<number | null>(null);
  const [removingFriendId, setRemovingFriendId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { current: currentAchievement, enqueue, dismiss: dismissAchievement } = useAchievementQueue();

  const loadFriendsPageData = useCallback(async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');

      const [friendsData, incomingRequestsData, outgoingRequestsData] = await Promise.all([
        getFriends(),
        getIncomingFriendRequests(),
        getOutgoingFriendRequests(),
      ]);

      setFriends(friendsData);
      setIncomingRequests(incomingRequestsData);
      setOutgoingRequests(outgoingRequestsData);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadFriendsPageData();
  }, [loadFriendsPageData]);

  useEffect(() => {
    const socket = getSocket();

    function handleFriendshipUpdated({ friends: updatedFriends }: { friends: PublicUser[] }) {
      setFriends(updatedFriends);
    }

    function handleRequestsUpdated({
      incomingRequests: updatedIncoming,
    }: {
      incomingRequests?: FriendshipRequest[];
    }) {
      if (Array.isArray(updatedIncoming)) {
        setIncomingRequests(updatedIncoming);
      }
    }

    function handleRequestRejected({ friendshipId }: { friendshipId: number }) {
      setOutgoingRequests((prev) => prev.filter((r) => r.id !== friendshipId));

      const normalizedSearch = findFriendsSearch.trim();
      if (normalizedSearch) {
        void searchUsers(normalizedSearch).then(setSearchResults).catch(() => { });
      }
    }

    function handleRequestAccepted({ friendshipId }: { friendshipId: number }) {
      setOutgoingRequests((prev) => prev.filter((r) => r.id !== friendshipId));

      const normalizedSearch = findFriendsSearch.trim();
      if (normalizedSearch) {
        void searchUsers(normalizedSearch).then(setSearchResults).catch(() => { });
      }
    }

    socket.on('friendship:updated', handleFriendshipUpdated);
    socket.on('friendship:requests_updated', handleRequestsUpdated);
    socket.on('friendship:request_rejected', handleRequestRejected);
    socket.on('friendship:request_accepted', handleRequestAccepted);

    return () => {
      socket.off('friendship:updated', handleFriendshipUpdated);
      socket.off('friendship:requests_updated', handleRequestsUpdated);
      socket.off('friendship:request_rejected', handleRequestRejected);
      socket.off('friendship:request_accepted', handleRequestAccepted);
    };
  }, [findFriendsSearch]);

  useEffect(() => {
    const normalizedSearch = findFriendsSearch.trim();

    if (!normalizedSearch) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        setIsSearching(true);
        setErrorMessage('');

        const users = await searchUsers(normalizedSearch);

        setSearchResults(users);
      } catch (error) {
        setSearchResults([]);
        setErrorMessage(error instanceof Error ? error.message : t('error'));
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timeoutId);
  }, [findFriendsSearch, t]);

  async function handleOpenChat(friendUserId: number) {
    try {
      setErrorMessage('');
      setSuccessMessage('');

      const conversation = await getOrCreateDirectConversation(friendUserId);

      navigate(`/chat?conversationId=${conversation.id}`);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    }
  }

  async function handleRemoveFriend(friendUserId: number) {
    try {
      setRemovingFriendId(friendUserId);
      setErrorMessage('');
      setSuccessMessage('');

      await removeFriend(friendUserId);
      setFriends((prev) => prev.filter((f) => f.id !== friendUserId));

      setSuccessMessage(t('friendRemoved'));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    } finally {
      setRemovingFriendId(null);
    }
  }

  async function handleAcceptRequest(friendshipId: number) {
    try {
      setProcessingRequestId(friendshipId);
      setErrorMessage('');
      setSuccessMessage('');

      const result = await acceptFriendRequest(friendshipId);
      setIncomingRequests((prev) => prev.filter((r) => r.id !== friendshipId));

      if (result?.newAchievements?.length > 0) {
        enqueue(result.newAchievements as AchievementDto[]);
      }

      if (result?.newAchievements?.length > 0) {
        enqueue(result.newAchievements as AchievementDto[]);
      }

      setSuccessMessage(t('friendRequestAccepted'));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleRejectRequest(friendshipId: number) {
    try {
      setProcessingRequestId(friendshipId);
      setErrorMessage('');
      setSuccessMessage('');

      await rejectFriendRequest(friendshipId);
      await loadFriendsPageData();

      setSuccessMessage(t('friendRequestRejected'));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    } finally {
      setProcessingRequestId(null);
    }
  }

  async function handleSendFriendRequest(userId: number) {
    try {
      setSendingToUserId(userId);
      setErrorMessage('');
      setSuccessMessage('');

      await sendFriendRequest(userId);

      const [outgoingRequestsData, users] = await Promise.all([
        getOutgoingFriendRequests(),
        searchUsers(findFriendsSearch.trim()),
      ]);

      setOutgoingRequests(outgoingRequestsData);
      setSearchResults(users);
      setSuccessMessage(t('friendRequestSent'));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t('error'));
    } finally {
      setSendingToUserId(null);
    }
  }

  function handleTabChange(tab: FriendsTab) {
    setActiveTab(tab);
    setFindFriendsSearch('');
  }

  return {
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
    handleCloseSuccess: () => setSuccessMessage(''),
    handleCloseError: () => setErrorMessage(''),
    currentAchievement,
    dismissAchievement,
  };
}