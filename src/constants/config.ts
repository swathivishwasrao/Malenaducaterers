// App-wide constants. No secrets here: Firebase client config comes from
// google-services.json (not committed) and is public-by-design anyway.

export const APP_NAME = 'MALENADU CATERERS';
export const TIMEZONE = 'Asia/Kolkata';

// Default reminder times (local IST, 24h "HH:mm"). User-configurable in Settings (Phase 12).
export const DEFAULT_REMINDER_TIMES = {
  dayBefore: '09:00',
  eventDay: '09:00',
} as const;

export const COLORS = {
  forestGreen: '#1F4D3A',
  cream: '#FBF7EE',
  white: '#FFFFFF',
  gold: '#C9A227',
  text: '#222222',
  textMuted: '#4A4A4A',
} as const;
