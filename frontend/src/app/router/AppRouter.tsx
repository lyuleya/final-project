import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AboutPage } from '../../features/info/pages/AboutPage';
import { ChatPage } from '../../features/chat/pages/ChatPage';
import { ContactsPage } from '../../features/info/pages/ContactsPage';
import { DanceCatalogPage } from '../../features/dances/pages/DanceCatalogPage';
import { LoginPage } from '../../features/auth/pages/LoginPage';
import { PrivacyPolicyPage } from '../../features/info/pages/PrivacyPolicyPage';
import { ProfilePage } from '../../features/profile/pages/ProfilePage';
import { RegisterPage } from '../../features/auth/pages/RegisterPage';
import { TermsOfUsePage } from '../../features/info/pages/TermsOfUsePage';
import { GuestOnlyRoute } from './GuestOnlyRoute';
import { ProtectedRoute } from './ProtectedRoute';
import { ScrollToTop } from './ScrollToTop';
import { FriendsPage } from '../../features/friends/pages/FriendsPage';
import { ForgotPasswordPage } from '../../features/auth/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '../../features/auth/pages/ResetPasswordPage';
import { DanceDetailsPage } from '../../features/dances/pages/DanceDetailsPage';
import { MovementPage } from '../../features/movements/pages/MovementPage';
import { ChallengesPage } from '../../features/challenges/pages/ChallengesPage';

export function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DanceCatalogPage />} />
          <Route path="/dance/:danceId" element={<DanceDetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route element={<GuestOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/dance/:danceId/movement/:movementId" element={<MovementPage />} />
            <Route path="/challenges" element={<ChallengesPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}