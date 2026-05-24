import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import type { PublicUser, SupportedLanguage } from '../../auth/types/auth.types';
import type { UpdateCurrentUserDto } from '../types/user-profile.types';
import { CARD_BORDER_RADIUS, CARD_BOX_SHADOW } from '../../../shared/theme/app-theme';
import { useI18n } from '../../../shared/i18n/useI18n';
import type { TranslationKey } from '../../../shared/i18n/i18n.types';

type ProfileEditFormProps = {
  user: PublicUser;
  isSaving: boolean;
  serverError?: string;
  labels: {
    title: string;
    name: string;
    nickname: string;
    language: string;
    email: string;
    currentPassword: string;
    currentPasswordHint: string;
    newPassword: string;
    confirmNewPassword: string;
    changePasswordTitle: string;
    save: string;
    cancel: string;
    ukrainian: string;
    english: string;
  };
  onSubmit: (payload: UpdateCurrentUserDto) => Promise<void>;
  onCancel: () => void;
};

export function ProfileEditForm({
  user,
  isSaving,
  serverError,
  labels,
  onSubmit,
  onCancel,
}: ProfileEditFormProps) {
  const { t } = useI18n();

  const [name, setName] = useState(user.name);
  const [nickname, setNickname] = useState(user.nickname);
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLanguage>(
    user.preferred_language,
  );
  const [email, setEmail] = useState(user.email);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [localErrorKey, setLocalErrorKey] = useState<TranslationKey | null>(null);

  const normalizedName = name.trim();
  const normalizedNickname = nickname.trim().toLowerCase();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedCurrentPassword = currentPassword.trim();
  const normalizedNewPassword = newPassword.trim();
  const normalizedConfirmNewPassword = confirmNewPassword.trim();

  const hasProfileChanges =
    normalizedName !== user.name ||
    normalizedNickname !== user.nickname ||
    normalizedEmail !== user.email.toLowerCase() ||
    preferredLanguage !== user.preferred_language;

  const isChangingPassword =
    normalizedNewPassword.length > 0 ||
    normalizedConfirmNewPassword.length > 0;

  const hasAnyChanges = hasProfileChanges || isChangingPassword;

  async function handleSubmit() {
    if (!hasAnyChanges) return;

    setLocalErrorKey(null);

    if (!normalizedCurrentPassword) {
      setLocalErrorKey('currentPasswordRequired');
      return;
    }

    if (isChangingPassword) {
      if (!normalizedNewPassword) {
        setLocalErrorKey('validationRequired');
        return;
      }

      if (normalizedNewPassword.length < 8) {
        setLocalErrorKey('validationPasswordMin');
        return;
      }

      if (normalizedNewPassword !== normalizedConfirmNewPassword) {
        setLocalErrorKey('passwordsDoNotMatch');
        return;
      }
    }

    await onSubmit({
      name: normalizedName,
      nickname: normalizedNickname,
      preferred_language: preferredLanguage,
      email: normalizedEmail,
      current_password: normalizedCurrentPassword,
      new_password: normalizedNewPassword || undefined,
    });
  }

  const localError = localErrorKey ? t(localErrorKey) : '';
  const displayError = localError || serverError;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: CARD_BORDER_RADIUS.lg,
        boxShadow: CARD_BOX_SHADOW,
        bgcolor: 'background.paper',
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h5" sx={{ mb: 3 }}>
          {labels.title}
        </Typography>

        {displayError ? (
          <Alert severity="error" sx={{ borderRadius: '16px', mb: 3 }}>
            {displayError}
          </Alert>
        ) : null}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2,
          }}
        >
          <TextField
            label={labels.name}
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
          />

          <TextField
            label={labels.nickname}
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            fullWidth
          />

          <TextField
            label={labels.email}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            fullWidth
          />

          <TextField
            select
            label={labels.language}
            value={preferredLanguage}
            onChange={(event) =>
              setPreferredLanguage(event.target.value as SupportedLanguage)
            }
            fullWidth
          >
            <MenuItem value="uk">{labels.ukrainian}</MenuItem>
            <MenuItem value="en">{labels.english}</MenuItem>
          </TextField>
        </Box>

        <Divider sx={{ my: 3 }} />

        <TextField
          label={labels.currentPassword}
          type="password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          helperText={labels.currentPasswordHint}
          fullWidth
          sx={{ mb: 3 }}
        />

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {labels.changePasswordTitle}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2,
          }}
        >
          <TextField
            label={labels.newPassword}
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            fullWidth
          />

          <TextField
            label={labels.confirmNewPassword}
            type="password"
            value={confirmNewPassword}
            onChange={(event) => setConfirmNewPassword(event.target.value)}
            fullWidth
          />
        </Box>

        <Box
          sx={{
            mt: 3,
            display: 'flex',
            gap: 1.5,
            flexWrap: 'wrap',
          }}
        >
          <Button
            variant="contained"
            onClick={() => void handleSubmit()}
            disabled={isSaving || !hasAnyChanges}
            sx={{ borderRadius: '999px', px: 4 }}
          >
            {labels.save}
          </Button>

          <Button
            variant="outlined"
            onClick={onCancel}
            disabled={isSaving}
            sx={{ borderRadius: '999px', px: 4 }}
          >
            {labels.cancel}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}