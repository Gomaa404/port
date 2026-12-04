export const STORAGE_KEYS = {
  theme: 'portfolio_theme',
  language: 'portfolio_language',
  plan: 'portfolio_selected_plan',
  currency: 'portfolio_selected_currency',
  country: 'portfolio_phone_country',
  contactDraft: 'portfolio_contact_draft',
  inquiryCounter: 'portfolio_inquiry_counter',
  inquiryLog: 'portfolio_inquiry_log',
} as const;

export function readStorage(key: string): string | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restriction errors
  }
}

export function removeStorage(key: string): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export function getInitialTheme(): 'light' | 'dark' {
  return readStorage(STORAGE_KEYS.theme) === 'dark' ? 'dark' : 'light';
}

export function getInitialLanguage(): 'ar' | 'en' {
  return readStorage(STORAGE_KEYS.language) === 'en' ? 'en' : 'ar';
}
