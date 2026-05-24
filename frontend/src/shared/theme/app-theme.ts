import { createTheme } from '@mui/material/styles';

const PRIMARY_MAIN = '#824880';
const PRIMARY_LIGHT = '#F3EAF3';
const PRIMARY_DARK = '#6A3768';

const BG_PAPER = '#FFFFFF';
const BG_DEFAULT = '#FAFAFA';
const TEXT_PRIMARY = '#1A1A1A';
const TEXT_SECONDARY = '#7A7F8C';
const DIVIDER = '#E8E8E8';

const MIN_APP_WIDTH = '360px';

const FONT_BODY = "'Montserrat', sans-serif";

export const CARD_BORDER_RADIUS = {
  sm: '16px',
  md: '24px',
  lg: '28px',
  xl: '32px',
};

export const CARD_BOX_SHADOW = '0 18px 40px rgba(26, 26, 26, 0.06)';
export const CARD_BOX_SHADOW_HOVER = '0 20px 50px rgba(0, 0, 0, 0.08)';
export const PANEL_BOX_SHADOW = '0 20px 60px rgba(0, 0, 0, 0.05)';
export const AVATAR_BOX_SHADOW = '0 10px 30px rgba(130, 72, 128, 0.18)';

export const PAGE_PADDING_TOP = { xs: 3, md: 5.5 } as const;
export const PAGE_PADDING_BOTTOM = { xs: 3, md: 4 } as const;
export const SECTION_GAP = 4;
export const ITEM_GAP = 3;
export const INLINE_GAP = 2;

export const appTheme = createTheme({
  palette: {
    primary: {
      main: PRIMARY_MAIN,
      light: PRIMARY_LIGHT,
      dark: PRIMARY_DARK,
      contrastText: BG_PAPER,
    },
    background: {
      default: BG_DEFAULT,
      paper: BG_PAPER,
    },
    text: {
      primary: TEXT_PRIMARY,
      secondary: TEXT_SECONDARY,
    },
    divider: DIVIDER,
  },
  typography: {
    fontFamily: FONT_BODY,
    h1: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '2.8rem',
      lineHeight: 1.15,
    },
    h2: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '2.8rem',
      lineHeight: 1.15,
    },
    h3: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.2,
    },
    h4: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '1.4rem',
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '1.1rem',
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: FONT_BODY,
      fontWeight: 600,
      fontSize: '0.95rem',
      lineHeight: 1.4,
    },
    body1: {
      lineHeight: 1.65,
    },
    body2: {
      lineHeight: 1.6,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          minWidth: MIN_APP_WIDTH,
        },
        body: {
          minWidth: MIN_APP_WIDTH,
          overflowX: 'auto',
        },
        '#root': {
          minWidth: MIN_APP_WIDTH,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '999px',
          minHeight: 44,
          paddingInline: 24,
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
        contained: {
          boxShadow: '0 8px 18px rgba(130, 72, 128, 0.28)',
          '&:hover': {
            boxShadow: '0 12px 24px rgba(130, 72, 128, 0.34)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderColor: PRIMARY_MAIN,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${DIVIDER}`,
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: BG_PAPER,
            transition: 'all 0.25s ease',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: DIVIDER,
            transition: 'border-color 0.25s ease',
          },
          '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: PRIMARY_MAIN,
          },
          '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: PRIMARY_MAIN,
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: BG_PAPER,
        },
      },
    },
  },
});