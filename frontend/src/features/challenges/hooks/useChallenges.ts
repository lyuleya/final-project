import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createDuel,
  createTemplate,
  getDuelProgress,
  getMyDuels,
  getTemplates,
  respondToDuel,
} from '../api/challenges.api';
import { getFriends } from '../../friends/api/friendships.api';
import { getSocket } from '../../chat/socket/socket';
import { useI18n } from '../../../shared/i18n/useI18n';
import { mapChallengeErrorKey } from '../../../shared/utils/challenges-error.utils';
import type {
  ChallengeDuel,
  ChallengeTemplate,
  DuelProgress,
  CreateTemplateDto,
} from '../types/challenges.types';
import type { PublicUser } from '../../auth/types/auth.types';

const completedProgressCache = new Map<number, DuelProgress>();

export function useChallenges() {
  const { t } = useI18n();

  const [duels, setDuels] = useState<ChallengeDuel[]>([]);
  const [templates, setTemplates] = useState<ChallengeTemplate[]>([]);
  const [friends, setFriends] = useState<PublicUser[]>([]);
  const [progressMap, setProgressMap] = useState<Record<number, DuelProgress>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [processingDuelId, setProcessingDuelId] = useState<number | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const duelsRef = useRef<ChallengeDuel[]>([]);

  useEffect(() => {
    duelsRef.current = duels;
  }, [duels]);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [duelsData, templatesData, friendsData] = await Promise.all([
        getMyDuels(),
        getTemplates(),
        getFriends(),
      ]);
      setDuels(duelsData);
      setTemplates(templatesData);
      setFriends(friendsData);
    } catch {
      setErrorMessage(t('loadDataError'));
    } finally {
      setIsLoading(false);
    }
  }, [t]);

  const loadProgress = useCallback(async (duelsToFetch: ChallengeDuel[]) => {

    const activeDuels = duelsToFetch.filter((d) => d.status === 'active');
    const uncachedCompleted = duelsToFetch.filter(
      (d) => (d.status === 'completed' || d.status === 'expired') && !completedProgressCache.has(d.id),
    );

    const toFetch = [...activeDuels, ...uncachedCompleted];
    const results = await Promise.allSettled(toFetch.map((d) => getDuelProgress(d.id)));

    const next: Record<number, DuelProgress> = {};

    results.forEach((result, i) => {
      if (result.status === 'fulfilled') {
        const duel = toFetch[i];
        next[duel.id] = result.value;
        if (duel.status === 'completed' || duel.status === 'expired') {
          completedProgressCache.set(duel.id, result.value);
        }
      }
    });

    duelsToFetch.forEach((duel) => {
      if (
        (duel.status === 'completed' || duel.status === 'expired') &&
        completedProgressCache.has(duel.id) &&
        !next[duel.id]
      ) {
        next[duel.id] = completedProgressCache.get(duel.id)!;
      }
    });

    setProgressMap((prev) => ({ ...prev, ...next }));
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    const duelsNeedingProgress = duels.filter(
      (d) => d.status === 'active' || d.status === 'completed' || d.status === 'expired',
    );
    if (duelsNeedingProgress.length > 0) void loadProgress(duelsNeedingProgress);
  }, [duels, loadProgress]);

  useEffect(() => {
    const socket = getSocket();

    const handleInvited = ({ duel }: { duel: ChallengeDuel }) => {
      setDuels((prev) => [duel, ...prev]);
    };
    const handleAccepted = ({ duel }: { duel: ChallengeDuel }) => {
      setDuels((prev) => prev.map((d) => (d.id === duel.id ? duel : d)));
    };
    const handleDeclined = ({ duel }: { duel: ChallengeDuel }) => {
      setDuels((prev) => prev.map((d) => (d.id === duel.id ? duel : d)));
    };
    const handleStarted = ({ duel }: { duel: ChallengeDuel }) => {
      setDuels((prev) => prev.map((d) => (d.id === duel.id ? duel : d)));
    };
    const handleResolved = ({ duel }: { duel: ChallengeDuel }) => {
      setProgressMap((prev) => {
        if (prev[duel.id]) {
          completedProgressCache.set(duel.id, prev[duel.id]);
        }
        return prev;
      });
      setDuels((prev) => prev.map((d) => (d.id === duel.id ? duel : d)));
    };

    const handleProgressUpdated = ({ progress }: { progress: DuelProgress }) => {
      const duel = duelsRef.current.find((d) => d.id === progress.duel_id);
      if (duel?.status === 'active') {
        setProgressMap((prev) => ({ ...prev, [progress.duel_id]: progress }));
      }
    };

    const handleFriendshipUpdated = ({ friends: updatedFriends }: { friends: PublicUser[] }) => {
      setFriends(updatedFriends);
    };

    const handleFriendshipRemoved = () => {
      void loadData();
    };

    socket.on('challenge:invited', handleInvited);
    socket.on('challenge:accepted', handleAccepted);
    socket.on('challenge:declined', handleDeclined);
    socket.on('challenge:started', handleStarted);
    socket.on('challenge:resolved', handleResolved);
    socket.on('challenge:cancelled', loadData);
    socket.on('challenge:progress_updated', handleProgressUpdated);
    socket.on('friendship:updated', handleFriendshipUpdated);
    socket.on('friendship:removed', handleFriendshipRemoved);

    return () => {
      socket.off('challenge:invited', handleInvited);
      socket.off('challenge:accepted', handleAccepted);
      socket.off('challenge:declined', handleDeclined);
      socket.off('challenge:started', handleStarted);
      socket.off('challenge:resolved', handleResolved);
      socket.off('challenge:cancelled', loadData);
      socket.off('challenge:progress_updated', handleProgressUpdated);
      socket.off('friendship:updated', handleFriendshipUpdated);
      socket.off('friendship:removed', handleFriendshipRemoved);
    };
  }, [loadData]);

  const handleCreateDuel = useCallback(
    async (templateId: number, opponentId: number) => {
      try {
        setIsCreating(true);
        const duel = await createDuel({ template_id: templateId, opponent_id: opponentId });
        setDuels((prev) => [duel, ...prev]);
        setSuccessMessage(t('challengeSent'));
      } catch (e) {
        setErrorMessage(t(mapChallengeErrorKey(e, 'challengeCreateError')));
      } finally {
        setIsCreating(false);
      }
    },
    [t],
  );

  const handleCreateTemplate = useCallback(
    async (dto: CreateTemplateDto) => {
      try {
        const template = await createTemplate(dto);
        setTemplates((prev) => [...prev, template]);
        return template;
      } catch (e) {
        setErrorMessage(t(mapChallengeErrorKey(e, 'challengeCreateError')));
        return null;
      }
    },
    [t],
  );

  const handleRespond = useCallback(
    async (duelId: number, accept: boolean) => {
      try {
        setProcessingDuelId(duelId);
        const updated = await respondToDuel(duelId, accept);
        setDuels((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
      } catch (e) {
        setErrorMessage(t(mapChallengeErrorKey(e, 'error')));
      } finally {
        setProcessingDuelId(null);
      }
    },
    [t],
  );

  return {
    duels,
    templates,
    friends,
    progressMap,
    isLoading,
    isCreating,
    processingDuelId,
    errorMessage,
    successMessage,
    handleCreateDuel,
    handleCreateTemplate,
    handleRespond,
    handleCloseError: () => setErrorMessage(''),
    handleCloseSuccess: () => setSuccessMessage(''),
  };
}
