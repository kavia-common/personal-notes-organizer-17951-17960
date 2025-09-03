export const Colors = {
  primary: '#1E90FF',
  secondary: '#FFD700',
  accent: '#FF69B4',
};

export type Theme = {
  mode: 'light' | 'dark';
  background: string;
  card: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  secondary: string;
  accent: string;
  danger: string;
  fabText: string;
};

export const LightTheme: Theme = {
  mode: 'light',
  background: '#FFFFFF',
  card: '#F8F9FB',
  text: '#1A1A1A',
  mutedText: '#6B7280',
  border: '#E5E7EB',
  primary: Colors.primary,
  secondary: Colors.secondary,
  accent: Colors.accent,
  danger: '#EF4444',
  fabText: '#FFFFFF',
};

export const DarkTheme: Theme = {
  mode: 'dark',
  background: '#0B1220',
  card: '#141B2D',
  text: '#E5E7EB',
  mutedText: '#94A3B8',
  border: '#1F2937',
  primary: Colors.primary,
  secondary: Colors.secondary,
  accent: Colors.accent,
  danger: '#F87171',
  fabText: '#0B1220',
};
