export const Theme = {
  colors: {
    background: ['#050510', '#0a0a25', '#000000'],
    primary: '#00f2fe',
    secondary: '#a0a0c0',
    accent: '#7000ff',
    success: '#00ffcc',
    error: '#ff3d71',
    text: {
      primary: '#ffffff',
      secondary: '#a0a0c0',
      muted: '#666680',
    },
    glass: {
      bg: 'rgba(255, 255, 255, 0.05)',
      border: 'rgba(255, 255, 255, 0.1)',
    }
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 30,
    full: 9999,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: '900', letterSpacing: -0.5 },
    h2: { fontSize: 24, fontWeight: '800' },
    subtitle: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
    caption: { fontSize: 13, fontWeight: '500', letterSpacing: 0.5 },
  },
  shadows: {
    glow: {
      shadowColor: '#00f2fe',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
    }
  }
};
