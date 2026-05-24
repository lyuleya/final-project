import { Alert, Box, Button, Snackbar, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../auth/hooks/useAuth';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useChallenges } from '../hooks/useChallenges';
import { DuelCard } from '../components/DuelCard';
import { CreateDuelModal } from '../components/CreateDuelModal';
import { ChallengesTabs, type ChallengesTab } from '../components/ChallengesTabs';
import type { DuelStatus } from '../types/challenges.types';

const TAB_STATUSES: Record<ChallengesTab, DuelStatus[]> = {
  active: ['active'],
  pending: ['pending'],
  finished: ['completed', 'expired', 'cancelled'],
};

export function ChallengesPage() {
  const { user } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<ChallengesTab>('active');
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);

  const opponentParam = searchParams.get('opponent');
  const preselectedOpponentId =
    opponentParam && !Number.isNaN(Number(opponentParam)) ? Number(opponentParam) : undefined;
  const isModalOpen = isManualModalOpen || Boolean(preselectedOpponentId);

  const {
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
    handleRespond,
    handleCloseError,
    handleCloseSuccess,
  } = useChallenges();

  const visibleDuels = duels.filter((duel) => TAB_STATUSES[activeTab].includes(duel.status));
  const pendingCount = duels.filter((duel) => duel.status === 'pending').length;
  const hasFriends = friends.length > 0;
  const isCreateDisabled = !hasFriends || templates.length === 0;

  async function handleSubmitDuel(templateId: number, opponentId: number) {
    await handleCreateDuel(templateId, opponentId);
    setIsManualModalOpen(false);

    if (preselectedOpponentId) {
      setSearchParams({}, { replace: true });
    }
  }

  function handleOpenModal() {
    setIsManualModalOpen(true);
  }

  function handleCloseModal() {
    setIsManualModalOpen(false);

    if (preselectedOpponentId) {
      setSearchParams({}, { replace: true });
    }
  }

  const emptyMessages: Record<ChallengesTab, string> = {
    active: t('noActiveDuels'),
    pending: t('noPendingDuels'),
    finished: t('noFinishedDuels'),
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box>
        <Typography variant="h2" sx={{ mb: 1.5, fontSize: { xs: '2rem', md: '2.8rem' } }}>
          {t('challengesTitle')}
        </Typography>

        <Typography color="text.secondary" sx={{ maxWidth: 620, mb: 2.5 }}>
          {t('challengesSubtitle')}
        </Typography>

        {!isLoading && !hasFriends && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {t('noFriendsForChallenge')}
          </Typography>
        )}

        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap', mt: 1 }}>
          <Button
            variant="contained"
            disabled={isCreateDisabled}
            onClick={handleOpenModal}
          >
            {t('newChallenge')}
          </Button>

          <Button
            variant="outlined"
            color="primary"
            onClick={() => navigate('/friends')}
          >
            {t('findFriends')}
          </Button>
        </Box>

      </Box>

      <ChallengesTabs
        activeTab={activeTab}
        pendingCount={pendingCount}
        labels={{
          active: t('challengesTabActive'),
          pending: t('challengesTabPending'),
          finished: t('challengesTabFinished'),
        }}
        onTabChange={setActiveTab}
      />

      {isLoading ? (
        <Typography color="text.secondary">{t('loading')}</Typography>
      ) : visibleDuels.length === 0 ? (
        <Typography color="text.secondary">{emptyMessages[activeTab]}</Typography>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {visibleDuels.map((duel) => (
            <DuelCard
              key={duel.id}
              duel={duel}
              currentUserId={user!.id}
              progress={progressMap[duel.id]}
              isProcessing={processingDuelId === duel.id}
              onAccept={() => void handleRespond(duel.id, true)}
              onDecline={() => void handleRespond(duel.id, false)}
            />
          ))}
        </Box>
      )}

      <CreateDuelModal
        open={isModalOpen}
        templates={templates}
        friends={friends}
        isLoading={isCreating}
        preselectedOpponentId={preselectedOpponentId}
        onSubmit={(templateId, opponentId) => void handleSubmitDuel(templateId, opponentId)}
        onClose={handleCloseModal}
      />

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={3000}
        onClose={handleCloseSuccess}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={handleCloseSuccess} sx={{ borderRadius: '14px' }}>
          {successMessage}
        </Alert>
      </Snackbar>

      <Snackbar
        open={Boolean(errorMessage)}
        autoHideDuration={4000}
        onClose={handleCloseError}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" onClose={handleCloseError} sx={{ borderRadius: '14px' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
