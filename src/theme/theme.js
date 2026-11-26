import { createTheme } from '@mui/material/styles';

export const brandColors = {
  olive: '#263D32',
  oliveDark: '#1C2E25',
  oliveLight: '#355244',
  ivory: '#F7F5EF',
  terracotta: '#B77950',
  terracottaDark: '#9A623D',
  sand: '#D9CBB8',
  charcoal: '#282824',
  mutedText: '#62615B',
  white: '#FFFFFF',
  border: '#E8E3D9',
  vegGreen: '#2E7D32',
  nonVegRed: '#B71C1C',
};

const theme = createTheme({
  palette: {
    primary: {
      main: brandColors.olive,
      dark: brandColors.oliveDark,
      light: brandColors.oliveLight,
      contrastText: brandColors.white,
    },
    secondary: {
      main: brandColors.terracotta,
      dark: brandColors.terracottaDark,
      light: '#CC946E',
      contrastText: brandColors.white,
    },
    background: {
      default: brandColors.ivory,
      paper: brandColors.white,
    },
    text: {
      primary: brandColors.charcoal,
      secondary: brandColors.mutedText,
    },
    divider: brandColors.border,
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
    },
    h2: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      letterSpacing: '-0.015em',
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      lineHeight: 1.25,
    },
    h4: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      lineHeight: 1.35,
    },
    h6: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontFamily: "'Inter', sans-serif",
      lineHeight: 1.7,
    },
    body2: {
      fontFamily: "'Inter', sans-serif",
      lineHeight: 1.6,
    },
    button: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.02em',
    },
    overline: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: '0.16em',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 22px',
          boxShadow: 'none',
          transition: 'all 0.25s ease',
          '&:hover': {
            boxShadow: '0 4px 14px rgba(38, 61, 50, 0.14)',
          },
        },
        containedPrimary: {
          backgroundColor: brandColors.olive,
          '&:hover': {
            backgroundColor: brandColors.oliveDark,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: `1px solid ${brandColors.border}`,
          boxShadow: '0 2px 12px rgba(40, 40, 36, 0.04)',
          backgroundImage: 'none',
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
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: brandColors.white,
            borderRadius: 10,
            '& fieldset': {
              borderColor: brandColors.border,
            },
            '&:hover fieldset': {
              borderColor: brandColors.sand,
            },
            '&.Mui-focused fieldset': {
              borderColor: brandColors.olive,
            },
          },
        },
      },
    },
  },
});

export default theme;
