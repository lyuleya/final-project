import { Box, Button, Dialog, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import { useState } from 'react';
import { useI18n } from '../../../shared/i18n/useI18n';
import type { ChallengeTemplate } from '../types/challenges.types';
import type { PublicUser } from '../../auth/types/auth.types';

function getTemplateMovesCount(template: ChallengeTemplate) {
  if (typeof template.moves_target === 'number') {
    return template.moves_target;
  }

  return template.dance_targets?.reduce((sum, target) => sum + target.moves_target, 0) ?? 0;
}

type Props = {
  open: boolean;
  templates: ChallengeTemplate[];
  friends: PublicUser[];
  isLoading: boolean;
  preselectedOpponentId?: number;
  onSubmit: (templateId: number, opponentId: number) => void;
  onClose: () => void;
};

export function CreateDuelModal({
  open,
  templates,
  friends,
  isLoading,
  preselectedOpponentId,
  onSubmit,
  onClose,
}: Props) {
  const { t } = useI18n();
  const [templateId, setTemplateId] = useState<number | ''>('');
  const [opponentId, setOpponentId] = useState<number | ''>(preselectedOpponentId ?? '');

  function handleSubmit() {
    if (templateId && opponentId) {
      onSubmit(Number(templateId), Number(opponentId));
      setTemplateId('');
      setOpponentId('');
    }
  }

  function handleClose() {
    setTemplateId('');
    setOpponentId('');
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle>{t('newChallenge')}</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          <FormControl fullWidth size="small">
            <InputLabel>{t('challengeSelect')}</InputLabel>
            <Select
              value={templateId}
              label={t('challengeSelect')}
              onChange={(e) => setTemplateId(e.target.value as number)}
            >
              {templates.map((tmpl) => (
                <MenuItem key={tmpl.id} value={tmpl.id}>
                  <Box>
                    <Typography variant="body2">{tmpl.title_uk}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {tmpl.duration_days} {t('daysShort')} · {getTemplateMovesCount(tmpl)} {t('movesShort')}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>{t('opponentSelect')}</InputLabel>
            <Select
              value={opponentId}
              label={t('opponentSelect')}
              onChange={(e) => setOpponentId(e.target.value as number)}
            >
              {friends.length === 0 && (
                <MenuItem disabled>{t('noFriendsForChallenge')}</MenuItem>
              )}
              {friends.map((f) => (
                <MenuItem key={f.id} value={f.id}>
                  {f.name} (@{f.nickname})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
            <Button variant="outlined" color="inherit" onClick={handleClose} sx={{ borderRadius: 2 }}>
              {t('cancel')}
            </Button>
            <Button
              variant="contained"
              disabled={!templateId || !opponentId || isLoading}
              onClick={handleSubmit}
              sx={{ borderRadius: 2 }}
            >
              {isLoading ? t('sending') : t('throwChallenge')}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}