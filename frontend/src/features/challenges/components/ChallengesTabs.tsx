import { Box, Button } from '@mui/material';

export type ChallengesTab = 'active' | 'pending' | 'finished';

type ChallengesTabsProps = {
  activeTab: ChallengesTab;
  pendingCount: number;
  labels: Record<ChallengesTab, string>;
  onTabChange: (tab: ChallengesTab) => void;
};

const TABS: ChallengesTab[] = ['active', 'pending', 'finished'];

export function ChallengesTabs({
  activeTab,
  pendingCount,
  labels,
  onTabChange,
}: ChallengesTabsProps) {
  function getTabLabel(tab: ChallengesTab) {
    if (tab === 'pending' && pendingCount > 0) {
      return `${labels[tab]} (${pendingCount})`;
    }

    return labels[tab];
  }

  return (
    <Box
      sx={{
        display: 'flex',
        gap: { xs: 2, md: 4 },
        overflowX: 'auto',
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
      }}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab;

        return (
          <Button
            key={tab}
            variant="text"
            onClick={() => onTabChange(tab)}
            sx={{
              minWidth: 'max-content',
              px: 0,
              pb: 1.5,
              borderRadius: 0,
              color: isActive ? 'text.primary' : 'text.secondary',
              borderBottom: '2px solid',
              borderColor: isActive ? 'primary.main' : 'transparent',
              boxShadow: 'none',
              '&:hover': {
                bgcolor: 'transparent',
                color: 'text.primary',
                boxShadow: 'none',
              },
            }}
          >
            {getTabLabel(tab)}
          </Button>
        );
      })}
    </Box>
  );
}
