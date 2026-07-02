// JS mirror of the Tailwind design tokens in ./tokens.css, for contexts that
// need raw values (inline SVG, motion durations, etc.) rather than classes.

export const colors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceDim: '#E2E8F0',
  divider: '#E5E7EB',
  primary: '#2563EB',
  contentPrimary: '#111827',
  contentSecondary: '#6B7280',
  contentTertiary: '#9CA3AF',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 32,
  full: 999,
  input: 24,
  sheet: 36,
};

// Spec spacing scale mapped onto Tailwind's default utility numbers
// (Tailwind's scale is already 4px-based, so no custom scale is needed —
// use p-1/p-2/p-4/p-6/p-8/p-12 directly in class names).
export const spacing = {
  space4: 4, // p-1
  space8: 8, // p-2
  space16: 16, // p-4
  space24: 24, // p-6
  space32: 32, // p-8
  space48: 48, // p-12
};

export const typography = {
  display: { size: 36, lineHeight: '120%', letterSpacing: '-0.02em', weight: 600 },
  heading: { size: 28, lineHeight: '130%', letterSpacing: '-0.01em', weight: 500 },
  subheading: { size: 20, lineHeight: '140%', weight: 500 },
  bodyLarge: { size: 18, lineHeight: '150%', weight: 400 },
  body: { size: 16, lineHeight: '150%', letterSpacing: '0.01em', weight: 400 },
  caption: { size: 14, lineHeight: '140%', letterSpacing: '0.02em', weight: 400 },
  overline: { size: 12, lineHeight: '120%', letterSpacing: '0.05em', weight: 600 },
};

export const motion = {
  duration: {
    instant: 100,
    fast: 200,
    normal: 300,
    slow: 500,
    long: 800,
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    entrance: 'cubic-bezier(0, 0, 0.2, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
  },
};
