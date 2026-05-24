import { Box, Button } from '@mui/material';

export type FriendsTab = 'all' | 'incoming' | 'outgoing' | 'find';

type FriendsTabsProps = {
  activeTab: FriendsTab;
  incomingRequestsCount: number;
  outgoingPendingCount: number;
  labels: {
    all: string;
    incoming: string;
    outgoing: string;
    find: string;
  };
  onTabChange: (tab: FriendsTab) => void;
};

const TABS: FriendsTab[] = ['all', 'incoming', 'outgoing', 'find'];

export function FriendsTabs({
  activeTab,
  incomingRequestsCount,
  outgoingPendingCount,
  labels,
  onTabChange,
}: FriendsTabsProps) {
  function getTabLabel(tab: FriendsTab) {
    if (tab === 'incoming' && incomingRequestsCount > 0) {
      return `${labels[tab]} (${incomingRequestsCount})`;
    }
    if (tab === 'outgoing' && outgoingPendingCount > 0) {
      return `${labels[tab]} (${outgoingPendingCount})`;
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