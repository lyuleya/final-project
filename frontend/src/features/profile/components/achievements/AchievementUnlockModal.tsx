import { Box, Fade, IconButton, Modal, Typography } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import type { AchievementDto } from '../../types/achievements.types';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import { CARD_BORDER_RADIUS } from '../../../../shared/theme/app-theme';
import { useI18n } from '../../../../shared/i18n/useI18n';
import { localize } from '../../../../shared/utils/localize.utils';

type AchievementUnlockModalProps = {
  achievement: AchievementDto | null;
  onClose: () => void;
};

export function AchievementUnlockModal({
  achievement,
  onClose,
}: AchievementUnlockModalProps) {
  const { t, language } = useI18n();
  return (
    <Modal
      open={Boolean(achievement)}
      onClose={onClose}
      closeAfterTransition
      slotProps={{
        backdrop: {
          sx: { backdropFilter: 'blur(6px)', bgcolor: 'rgba(0,0,0,0.35)' },
        },
      }}
    >
      <Fade in={Boolean(achievement)}>
        <Box
          tabIndex={-1}
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 320, sm: 420 },
            bgcolor: 'background.paper',
            borderRadius: CARD_BORDER_RADIUS.xl,
            boxShadow: '0 32px 80px rgba(0,0,0,0.18)',
            p: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            textAlign: 'center',
            outline: 'none',
          }}
        >
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              position: 'absolute',
              top: 16,
              right: 16,
              color: 'text.secondary',
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>

          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {t('achievementUnlocked')}
          </Typography>

          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              bgcolor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              animation: 'popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              '@keyframes popIn': {
                '0%': { transform: 'scale(0.5)', opacity: 0 },
                '100%': { transform: 'scale(1)', opacity: 1 },
              },
            }}
          >
            <EmojiEventsRoundedIcon sx={{ fontSize: '3rem', color: 'primary.main' }} />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {achievement
                ? localize(achievement.name_uk, achievement.name_en, language)
                : ''}
            </Typography>

            {achievement?.description_uk || achievement?.description_en ? (
              <Typography variant="body2" color="text.secondary">
                {localize(achievement.description_uk ?? '', achievement.description_en, language)}
              </Typography>
            ) : null}
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
}