import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"SF Pro Text"',
      '"SF Pro Display"',
      'Inter',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h6: {
      fontSize: '18px',
      fontWeight: 600,
      lineHeight: 1.33,
    },
    body1: {
      fontSize: '16px',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '14px',
      lineHeight: 1.43,
    },
  },
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#ffc107',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#000000',
      secondary: '#666666',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '8px',
          fontWeight: 500,
          fontSize: '16px',
          minHeight: '44px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            '&.Mui-focused': {
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1976d2',
                borderWidth: '2px',
              },
            },
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: '4px',
          width: '32px',
          height: '32px',
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#ffc107',
          '&.Mui-checked': {
            color: '#ffc107',
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: '#ffc107',
          '&.Mui-checked': {
            color: '#ffc107',
          },
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          color: '#000000',
        },
        thumb: {
          width: '16px',
          height: '16px',
        },
        track: {
          height: '4px',
        },
        rail: {
          height: '4px',
          backgroundColor: '#e0e0e0',
        },
      },
    },
  },
});

export default theme;

