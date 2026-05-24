import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useState } from 'react';
import { CARD_BORDER_RADIUS } from '../../../shared/theme/app-theme';
import { blurActiveElement } from '../../../shared/utils/focus.utils';

type MovementProgressProps = {
  isCompleted: boolean;
  markAsCompletedLabel: string;
  alreadyCompletedLabel: string;
  confirmTitle: string;
  confirmText: string;
  confirmYes: string;
  confirmNo: string;
  onComplete: () => void | Promise<void>;
};

export function MovementProgress({
  isCompleted,
  markAsCompletedLabel,
  alreadyCompletedLabel,
  confirmTitle,
  confirmText,
  confirmYes,
  confirmNo,
  onComplete,
}: MovementProgressProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleOpenConfirm = () => {
    blurActiveElement();
    setConfirmOpen(true);
  };

  if (isCompleted) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'success.main' }}>
          <CheckCircleRoundedIcon />
          <Typography sx={{ fontWeight: 600 }}>{alreadyCompletedLabel}</Typography>
        </Box>
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<CheckCircleRoundedIcon />}
          onClick={handleOpenConfirm}
          sx={{ borderRadius: '999px', px: 4 }}
        >
          {markAsCompletedLabel}
        </Button>
      </Box>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        slotProps={{ paper: { sx: { borderRadius: CARD_BORDER_RADIUS.md, p: 1 } } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>{confirmTitle}</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">{confirmText}</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            variant="outlined"
            onClick={() => setConfirmOpen(false)}
            sx={{ borderRadius: '999px' }}
          >
            {confirmNo}
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setConfirmOpen(false);
              void onComplete();
            }}
            sx={{ borderRadius: '999px' }}
          >
            {confirmYes}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}