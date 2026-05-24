import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  acceptFriendRequest,
  getIncomingFriendRequests,
  getOutgoingFriendRequests,
  rejectFriendRequest,
} from '../../friends/api/friendships.api';
import { getMyConversations } from '../../chat/api/chat.api';
import {
  getPendingInvitations,
  getAcceptedDuels,
  getFinishedDuels,
  respondToDuel,
} from '../../challenges/api/challenges.api';
import { getSocket } from '../../chat/socket/socket';
import { useAuth } from '../../auth/hooks/useAuth';
import { useAchievementQueue } from '../../profile/hooks/useAchievementQueue';
import type { FriendshipRequest } from '../../friends/types/friendship.types';
import type { Conversation } from '../../chat/types/chat.types';
import type { ChallengeDuel } from '../../challenges/types/challenges.types';
import type { AchievementDto } from '../../profile/types/achievements.types';

export type OutgoingRequest = {
  id: number;
  addressee_name: string;
  addressee_nickname: string;
  status: 'pending' | 'accepted' | 'rejected';
};

export type RemovedFromFriendsNotification = {
  id: string;
  removedByUserId: number;
  removedByNickname: string;
  removedByName: string;
  timestamp: number;
};

const DISMISSED_KEY = 'dismissed_request_notifications';
const DISMISSED_CHALLENGES_KEY = 'dismissed_challenge_notifications';
const DISMISSED_ACCEPTED_KEY = 'dismissed_accepted_challenge_notifications';
const REMOVED_FROM_FRIENDS_KEY = 'removed_from_friends_notifications';

function getDismissedIds(key: string): Set<number> {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as number[]) : []);
  } catch {
    return new Set();
  }
}

function addDismissedId(key: string, id: number) {
  const existing = getDismissedIds(key);
  existing.add(id);
  localStorage.setItem(key, JSON.stringify([...existing]));
}

function getRemovedNotifications(): RemovedFromFriendsNotification[] {
  try {
    const raw = localStorage.getItem(REMOVED_FROM_FRIENDS_KEY);
    return raw ? (JSON.parse(raw) as RemovedFromFriendsNotification[]) : [];
  } catch {
    return [];
  }
}

function saveRemovedNotifications(notifications: RemovedFromFriendsNotification[]) {
  localStorage.setItem(REMOVED_FROM_FRIENDS_KEY, JSON.stringify(notifications));
}

export function useNotifications() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { current: currentAchievement, enqueue: enqueueAchievement, dismiss: dismissAchievement } =
    useAchievementQueue();

  const [isLoading, setIsLoading] = useState(false);
  const [incomingRequests, setIncomingRequests] = useState<FriendshipRequest[]>([]);
  const [resolvedRequests, setResolvedRequests] = useState<OutgoingRequest[]>([]);
  const [unreadConversations, setUnreadConversations] = useState<Conversation[]>([]);
  const [pendingChallenges, setPendingChallenges] = useState<ChallengeDuel[]>([]);
  const [resolvedChallenges, setResolvedChallenges] = useState<ChallengeDuel[]>([]);
  const [acceptedChallenges, setAcceptedChallenges] = useState<ChallengeDuel[]>([]);
  const [removedFromFriends, setRemovedFromFriends] = useState<RemovedFromFriendsNotification[]>(
    () => getRemovedNotifications(),
  );
  const [challengeActionLoadingId, setChallengeActionLoadingId] = useState<number | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  const totalUnreadMessages = unreadConversations.reduce(
    (sum, c) => sum + Number(c.unread_count),
    0,
  );

  const totalCount =
    incomingRequests.length +
    resolvedRequests.length +
    totalUnreadMessages +
    pendingChallenges.length +
    resolvedChallenges.length +
    acceptedChallenges.length +
    removedFromFriends.length;

  const load = useCallback(async () => {
    try {
      setIsLoading(true);

      const [incoming, outgoing, conversations, invitations, completed, acceptedDuelsData] =
        await Promise.all([
          getIncomingFriendRequests(),
          getOutgoingFriendRequests(),
          getMyConversations(),
          getPendingInvitations(),
          getFinishedDuels(),
          getAcceptedDuels(),
        ]);

      setIncomingRequests(incoming);

      const dismissedRequests = getDismissedIds(DISMISSED_KEY);
      const resolved = (outgoing as OutgoingRequest[]).filter(
        (r) => (r.status === 'accepted' || r.status === 'rejected') && !dismissedRequests.has(r.id),
      );
      setResolvedRequests(resolved);

      setUnreadConversations(
        (conversations as Conversation[]).filter((c) => Number(c.unread_count) > 0),
      );

      setPendingChallenges(invitations);

      const dismissedChallenges = getDismissedIds(DISMISSED_CHALLENGES_KEY);
      setResolvedChallenges(
        (completed as ChallengeDuel[]).filter((d) => !dismissedChallenges.has(d.id)),
      );

      const dismissedAccepted = getDismissedIds(DISMISSED_ACCEPTED_KEY);
      setAcceptedChallenges(
        (acceptedDuelsData as ChallengeDuel[]).filter((d) => !dismissedAccepted.has(d.id)),
      );

      setRemovedFromFriends(getRemovedNotifications());
    } catch {
      //
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const socket = getSocket();

    function handleUpdate() {
      void load();
    }

    function handleRemovedFromFriends({
      removedBy,
    }: {
      removedBy: { id: number; nickname: string; name: string };
    }) {
      const notification: RemovedFromFriendsNotification = {
        id: `${removedBy.id}_${Date.now()}`,
        removedByUserId: removedBy.id,
        removedByNickname: removedBy.nickname,
        removedByName: removedBy.name,
        timestamp: Date.now(),
      };

      setRemovedFromFriends((prev) => {
        const updated = [notification, ...prev];
        saveRemovedNotifications(updated);
        return updated;
      });
    }

    socket.on('connect', handleUpdate);
    socket.on('conversation_updated', handleUpdate);
    socket.on('conversation_read', handleUpdate);
    socket.on('friendship:requests_updated', handleUpdate);
    socket.on('friendship:request_accepted', handleUpdate);
    socket.on('friendship:request_rejected', handleUpdate);
    socket.on('challenge:invited', handleUpdate);
    socket.on('challenge:accepted', handleUpdate);
    socket.on('challenge:declined', handleUpdate);
    socket.on('challenge:resolved', handleUpdate);
    socket.on('friendship:removed', handleRemovedFromFriends);

    return () => {
      socket.off('connect', handleUpdate);
      socket.off('conversation_updated', handleUpdate);
      socket.off('conversation_read', handleUpdate);
      socket.off('friendship:requests_updated', handleUpdate);
      socket.off('friendship:request_accepted', handleUpdate);
      socket.off('friendship:request_rejected', handleUpdate);
      socket.off('challenge:invited', handleUpdate);
      socket.off('challenge:accepted', handleUpdate);
      socket.off('challenge:declined', handleUpdate);
      socket.off('challenge:resolved', handleUpdate);
      socket.off('friendship:removed', handleRemovedFromFriends);
    };
  }, [load]);

  function dismissAllResolved() {
    if (resolvedRequests.length === 0) return;
    const existing = getDismissedIds(DISMISSED_KEY);
    for (const req of resolvedRequests) existing.add(req.id);
    localStorage.setItem(DISMISSED_KEY, JSON.stringify([...existing]));
    setResolvedRequests([]);
  }

  function dismissOne(id: number) {
    addDismissedId(DISMISSED_KEY, id);
    setResolvedRequests((prev) => prev.filter((r) => r.id !== id));
  }

  function dismissAcceptedChallenge(id: number) {
    addDismissedId(DISMISSED_ACCEPTED_KEY, id);
    setAcceptedChallenges((prev) => prev.filter((d) => d.id !== id));
  }

  function dismissAllAcceptedChallenges() {
    for (const d of acceptedChallenges) addDismissedId(DISMISSED_ACCEPTED_KEY, d.id);
    setAcceptedChallenges([]);
  }

  function dismissChallenge(id: number) {
    addDismissedId(DISMISSED_CHALLENGES_KEY, id);
    setResolvedChallenges((prev) => prev.filter((d) => d.id !== id));
  }

  function dismissAllChallenges() {
    for (const d of resolvedChallenges) addDismissedId(DISMISSED_CHALLENGES_KEY, d.id);
    setResolvedChallenges([]);
  }

  function dismissRemovedFromFriends(id: string) {
    setRemovedFromFriends((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      saveRemovedNotifications(updated);
      return updated;
    });
  }

  function dismissAllRemovedFromFriends() {
    setRemovedFromFriends([]);
    saveRemovedNotifications([]);
  }

  async function handleAccept(friendshipId: number) {
    try {
      setActionLoadingId(friendshipId);
      const result = await acceptFriendRequest(friendshipId);
      if (result?.newAchievements?.length > 0) {
        enqueueAchievement(result.newAchievements as AchievementDto[]);
      }
      await load();
    } catch {
      //
    } finally {
      setActionLoadingId(null);
    }
  }

  async function handleReject(friendshipId: number) {
    try {
      setActionLoadingId(friendshipId);
      await rejectFriendRequest(friendshipId);
      await load();
    } catch {
      //
    } finally {
      setActionLoadingId(null);
    }
  }

  async function handleAcceptChallenge(duelId: number) {
    try {
      setChallengeActionLoadingId(duelId);
      await respondToDuel(duelId, true);
      await load();
    } catch {
      //
    } finally {
      setChallengeActionLoadingId(null);
    }
  }

  async function handleDeclineChallenge(duelId: number) {
    try {
      setChallengeActionLoadingId(duelId);
      await respondToDuel(duelId, false);
      await load();
    } catch {
      //
    } finally {
      setChallengeActionLoadingId(null);
    }
  }

  function navigateToChat(conversationId: number) {
    navigate(`/chat?conversationId=${conversationId}`);
  }

  return {
    isLoading,
    incomingRequests,
    resolvedRequests,
    unreadConversations,
    pendingChallenges,
    resolvedChallenges,
    removedFromFriends,
    currentUserId: user?.id ?? null,
    totalCount,
    actionLoadingId,
    challengeActionLoadingId,
    currentAchievement,
    dismissAchievement,
    load,
    dismissAllResolved,
    dismissOne,
    acceptedChallenges,
    dismissAcceptedChallenge,
    dismissAllAcceptedChallenges,
    dismissChallenge,
    dismissAllChallenges,
    dismissRemovedFromFriends,
    dismissAllRemovedFromFriends,
    handleAccept,
    handleReject,
    handleAcceptChallenge,
    handleDeclineChallenge,
    navigateToChat,
  };
}