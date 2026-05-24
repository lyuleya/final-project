import { useEffect, useState } from 'react';
import { Alert, Box, Divider, Snackbar, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getMyAnalytics } from '../api/analytics.api';
import { getOrCreateDirectConversation } from '../../chat/api/chat.api';
import { getFriends } from '../../friends/api/friendships.api';
import { updateCurrentUser } from '../api/users.api';
import { useAuth } from '../../auth/hooks/useAuth';
import { ProfileAnalyticsSection } from '../components/analytics/ProfileAnalyticsSection';
import { ProfileEditForm } from '../components/ProfileEditForm';
import { ProfileFriendsPreview } from '../components/ProfileFriendsPreview';
import { ProfileHeader } from '../components/ProfileHeader';
import { useI18n } from '../../../shared/i18n/useI18n';
import type { PublicUser } from '../../auth/types/auth.types';
import type { UpdateCurrentUserDto } from '../types/user-profile.types';
import type { UserAnalytics } from '../types/analytics.types';
import { getMyAchievements } from '../api/achievements.api';
import type { AchievementDto } from '../types/achievements.types';
import { AchievementsSection } from '../components/achievements/AchievementsSection';
import { getSocket } from '../../chat/socket/socket';
import { mapProfileErrorKey } from '../../../shared/utils/profile-error.utils';

export function ProfilePage() {
  const { user, setCurrentUser } = useAuth();
  const { t, language, setLanguage } = useI18n();
  const navigate = useNavigate();

  const [profileUser, setProfileUser] = useState<PublicUser | null>(user);
  const [friends, setFriends] = useState<PublicUser[]>([]);

  const [analytics, setAnalytics] = useState<UserAnalytics | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [achievements, setAchievements] = useState<AchievementDto[]>([]);

  useEffect(() => {
    setProfileUser(user);
  }, [user]);

  useEffect(() => {
    async function loadProfileData() {
      try {
        setErrorMessage('');

        const [friendsData, analyticsData, achievementsData] = await Promise.all([
          getFriends(),
          getMyAnalytics(),
          getMyAchievements(),
        ]);

        setFriends(friendsData);
        setAnalytics(analyticsData);
        setAchievements(achievementsData);
      } catch (error) {
        setErrorMessage(
          t(mapProfileErrorKey(error, 'updateFailed')),
        );
      }
    }

    void loadProfileData();
  }, [t]);

  useEffect(() => {
    const socket = getSocket();

    function handleFriendshipUpdated({ friends: updatedFriends }: { friends: PublicUser[] }) {
      setFriends(updatedFriends);
    }

    socket.on('friendship:updated', handleFriendshipUpdated);

    return () => {
      socket.off('friendship:updated', handleFriendshipUpdated);
    };
  }, []);

  async function handleSaveProfile(payload: UpdateCurrentUserDto) {
    try {
      setIsSavingProfile(true);
      setErrorMessage('');
      setSuccessMessage('');

      const updatedUser = await updateCurrentUser(payload);

      setProfileUser(updatedUser);
      setCurrentUser(updatedUser);
      setLanguage(updatedUser.preferred_language);
      setIsEditMode(false);
      setSuccessMessage(t('profileSaved'));
    } catch (error) {
      setErrorMessage(
        t(mapProfileErrorKey(error, 'updateFailed')),
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handleOpenChat(friendUserId: number) {
    try {
      setErrorMessage('');
      setSuccessMessage('');

      const conversation = await getOrCreateDirectConversation(friendUserId);

      navigate(`/chat?conversationId=${conversation.id}`);
    } catch (error) {
      setErrorMessage(
        t(mapProfileErrorKey(error, 'updateFailed')),
      );
    }
  }

  function handleCloseSuccessMessage() {
    setSuccessMessage('');
  }

  if (!profileUser) {
    return null;
  }

  const activityData = Array.isArray(analytics?.activity)
    ? (() => {
      if (analytics.activity.length === 0) return [];

      const dataMap = new Map(
        analytics.activity.map((item) => [
          new Date(item.date).toLocaleDateString(),
          Number(item.moves_count),
        ]),
      );

      const dates = analytics.activity.map((item) => new Date(item.date));
      const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
      const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));

      const result = [];
      const current = new Date(minDate);

      while (current <= maxDate) {
        const label = current.toLocaleDateString();
        result.push({
          day: label,
          minutes: dataMap.get(label) ?? 0,
        });
        current.setDate(current.getDate() + 1);
      }

      return result;
    })()
    : [];

  const danceProgressData = Array.isArray(analytics?.dance_progress)
    ? analytics.dance_progress.map((dance) => ({
      name: language === 'uk' ? dance.name_uk : dance.name_en,
      completed: Number(dance.completed),
      total: Number(dance.total),
    }))
    : [];

  const difficultyData = Array.isArray(analytics?.difficulty_distribution)
    ? analytics.difficulty_distribution.map((difficulty) => ({
      name:
        language === 'uk'
          ? difficulty.difficulty_level_uk
          : difficulty.difficulty_level_en,
      value: Number(difficulty.value),
    }))
    : [];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <ProfileHeader
        name={profileUser.name}
        nickname={profileUser.nickname}
        email={profileUser.email}
        editLabel={t('editProfile')}
        onEditClick={() => setIsEditMode((previousValue) => !previousValue)}
      />

      {isEditMode ? (
        <ProfileEditForm
          key={`${profileUser.id}-${profileUser.updated_at}`}
          user={profileUser}
          isSaving={isSavingProfile}
          labels={{
            title: t('editProfile'),
            name: t('name'),
            nickname: t('nickname'),
            language: t('language'),
            email: t('email'),
            currentPassword: t('currentPassword'),
            currentPasswordHint: t('currentPasswordHint'),
            changePasswordTitle: t('changePasswordSection'),
            newPassword: t('newPassword'),
            confirmNewPassword: t('confirmNewPassword'),
            save: t('save'),
            cancel: t('cancel'),
            ukrainian: t('ukrainian'),
            english: t('english'),
          }}
          serverError={errorMessage}
          onSubmit={handleSaveProfile}
          onCancel={() => setIsEditMode(false)}
        />
      ) : null}

      {!isEditMode && errorMessage ? <Alert severity="error">{errorMessage}</Alert> : null}

      <Divider />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="h4">{t('analyticsTitle')}</Typography>

        <ProfileAnalyticsSection
          title=""
          activityTitle={t('practiceActivity')}
          danceProgressTitle={t('danceProgress')}
          difficultyTitle={t('difficultyDistribution')}
          streakTitle={t('streakTitle')}
          streakSubtitle={t('streakSubtitle')}
          streakDays={analytics?.streak_days ?? 0}
          activityTooltipLabel={t('movesShort')}
          activityData={activityData}
          danceProgressData={danceProgressData}
          difficultyData={difficultyData}
        />
      </Box>

      <Divider />

      <AchievementsSection
        title={t('achievements')}
        lockedLabel={t('locked')}
        categoryLabels={{
          moves: t('categoryMoves'),
          dances: t('categoryDances'),
          streak: t('categoryStreak'),
          social: t('categorySocial'),
        }}
        achievements={achievements}
        language={language}
      />

      <Divider />

      <ProfileFriendsPreview
        title={t('friendsSection')}
        seeAllLabel={t('seeAll')}
        emptyText={t('noFriends')}
        chatLabel={t('goToChat')}
        challengeLabel={t('challengeFriend')}
        friends={friends}
        onOpenChat={(friendUserId) => void handleOpenChat(friendUserId)}
      />

      <Snackbar
        open={Boolean(successMessage)}
        autoHideDuration={3000}
        onClose={handleCloseSuccessMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={handleCloseSuccessMessage}
          sx={{ borderRadius: '14px' }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

