import { AppRouter } from './router/AppRouter';
import { useGlobalAchievements } from '../shared/hooks/useGlobalAchievements';
import { AchievementUnlockModal } from '../features/profile/components/achievements/AchievementUnlockModal';

function App() {
  const { currentAchievement, dismissAchievement } = useGlobalAchievements();

  return (
    <>
      <AppRouter />
      <AchievementUnlockModal
        achievement={currentAchievement}
        onClose={dismissAchievement}
      />
    </>
  );
}

export default App;