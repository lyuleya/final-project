import { Alert, Box, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { MovementNavigation } from '../components/MovementNavigation';
import { MovementSteps } from '../components/MovementSteps';
import { MovementTip } from '../components/MovementTip';
import { MovementStatCards } from '../components/MovementStatCards';
import { MovementProgress } from '../components/MovementProgress';
import { MovementModel } from '../components/MovementModel';
import { MovementGenderToggle } from '../components/MovementGenderToggle';
import { MovementPageTitle } from '../components/MovementPageTitle';
import { AchievementUnlockModal } from '../../profile/components/achievements/AchievementUnlockModal';
import { CatalogState } from '../../dances/components/catalog/CatalogState';
import { useI18n } from '../../../shared/i18n/useI18n';
import { useMovementPage } from '../hooks/useMovementPage';
import { localize } from '../../../shared/utils/localize.utils';

export function MovementPage() {
  const navigate = useNavigate();
  const { t, language } = useI18n();

  const {
    danceId,
    currentMovement,
    previousMovement,
    nextMovement,
    isAuthorized,
    isCompleted,
    isLoading,
    errorMessage,
    modelGender,
    modelUrl,
    fallbackModelUrl,
    hasAnimatedModel,
    currentAchievement,
    setModelGender,
    handleComplete,
    dismissAchievement,
  } = useMovementPage();

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 320,
        }}
      >
        <CircularProgress sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  if (errorMessage || !currentMovement || !danceId) {
    return <CatalogState message={errorMessage || t('error')} color="error" />;
  }

  const name = localize(
    currentMovement.movement_name_uk,
    currentMovement.movement_name_en,
    language,
  );

  const difficulty = localize(
    currentMovement.difficulty_level_uk,
    currentMovement.difficulty_level_en,
    language,
  );

  const isLeader = modelGender === 'male';

  const steps = (() => {
    if (isLeader) {
      return language === 'uk'
        ? currentMovement.steps_leader_uk
        : currentMovement.steps_leader_en;
    }

    return language === 'uk'
      ? currentMovement.steps_follower_uk
      : currentMovement.steps_follower_en;
  })() ?? [];

  const tip = currentMovement.tip_uk !== null && currentMovement.tip_en !== null
    ? localize(currentMovement.tip_uk, currentMovement.tip_en, language)
    : null;

  const direction = language === 'uk'
    ? currentMovement.direction_uk
    : currentMovement.direction_en;

  const stats = currentMovement.rhythm !== null && direction !== null
    ? [
      {
        label: t('rhythmLabel'),
        value: currentMovement.rhythm,
        tooltip: t('rhythmTooltip'),
      },
      {
        label: t('directionLabel'),
        value: direction,
        tooltip: t('directionTooltip'),
      },
    ]
    : [];

  return (
    <Box
      component="section"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 2.5, sm: 3, md: 4 },
        width: '100%',
        minWidth: 0,
      }}
    >
      <MovementNavigation
        backLabel={t('backToDance')}
        previousLabel={t('previousMove')}
        nextLabel={t('nextMove')}
        hasPrev={Boolean(previousMovement)}
        hasNext={Boolean(nextMovement)}
        onBack={() => navigate(`/dance/${danceId}`)}
        onPrev={() => {
          if (previousMovement) {
            navigate(`/dance/${danceId}/movement/${previousMovement.id}`);
          }
        }}
        onNext={() => {
          if (nextMovement) {
            navigate(`/dance/${danceId}/movement/${nextMovement.id}`);
          }
        }}
      />

      <MovementPageTitle
        name={name}
        difficulty={difficulty}
        isAuthorized={isAuthorized}
        isCompleted={isCompleted}
      />

      {errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          width: '100%',
        }}
      >
        <MovementGenderToggle value={modelGender} onChange={setModelGender} />
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            lg: 'minmax(0, 1.05fr) minmax(320px, 0.95fr)',
          },
          gap: { xs: 2.5, sm: 3, lg: 4 },
          alignItems: 'start',
          width: '100%',
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            position: { xs: 'relative', lg: 'sticky' },
            top: { lg: 96 },
            alignSelf: 'start',
            width: '100%',
            minWidth: 0,
          }}
        >
          <MovementModel
            key={modelUrl}
            modelUrl={modelUrl}
            fallbackModelUrl={fallbackModelUrl}
            hasAnimatedModel={hasAnimatedModel}
            animationInProgressLabel={t('animationInProgress')}
            playLabel={t('playAnimation')}
            pauseLabel={t('pauseAnimation')}
            rotateLabel={t('rotateModel')}
            resetLabel={t('resetModel')}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 2, sm: 2.5 },
            minWidth: 0,
          }}
        >
          <MovementSteps title={t('howToPerform')} steps={steps} />
        </Box>
      </Box>

      {stats.length > 0 ? <MovementStatCards stats={stats} /> : null}

      {tip ? <MovementTip title={t('tipLabel')} tip={tip} /> : null}

      {isAuthorized ? (
        <MovementProgress
          isCompleted={isCompleted}
          markAsCompletedLabel={t('markAsCompleted')}
          alreadyCompletedLabel={t('alreadyCompleted')}
          confirmTitle={t('confirmCompleteTitle')}
          confirmText={t('confirmCompleteText')}
          confirmYes={t('confirmYes')}
          confirmNo={t('confirmNo')}
          onComplete={handleComplete}
        />
      ) : null}

      <AchievementUnlockModal
        achievement={currentAchievement}
        onClose={dismissAchievement}
      />
    </Box>
  );
}