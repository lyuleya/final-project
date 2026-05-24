export type DanceNavigationItem = {
  id: number;
  labelKey: string;
  path: string;
};

export const DANCE_NAVIGATION_ITEMS: DanceNavigationItem[] = [
  { id: 6, labelKey: 'samba', path: '/dance/6' },
  { id: 7, labelKey: 'chaChaCha', path: '/dance/7' },
  { id: 8, labelKey: 'rumba', path: '/dance/8' },
  { id: 9, labelKey: 'pasoDoble', path: '/dance/9' },
  { id: 10, labelKey: 'jive', path: '/dance/10' },
  { id: 1, labelKey: 'slowWaltz', path: '/dance/1' },
  { id: 2, labelKey: 'tango', path: '/dance/2' },
  { id: 3, labelKey: 'vienneseWaltz', path: '/dance/3' },
  { id: 4, labelKey: 'foxtrot', path: '/dance/4' },
  { id: 5, labelKey: 'quickstep', path: '/dance/5' },
];