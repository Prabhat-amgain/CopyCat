export const THEME_STORAGE_KEY = 'copycat-theme-mode';
export const LEGACY_THEME_STORAGE_KEY = 'copycat-theme';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Resolves the initial theme from an explicit user choice only.
 * Always defaults to light mode (`false`) regardless of OS/system dark preference,
 * and clears legacy auto-persisted OS theme keys so prior visits start in light mode.
 */
export function readExplicitDarkPreference(storage: StorageLike | null | undefined): boolean {
  if (!storage) return false;
  try {
    try {
      storage.removeItem(LEGACY_THEME_STORAGE_KEY);
    } catch {
      // Ignore storage cleanup errors in restricted browser contexts
    }
    return storage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

/**
 * Persists an explicit user click on the light/dark toggle button.
 */
export function persistExplicitThemePreference(
  storage: StorageLike | null | undefined,
  isDark: boolean
): void {
  if (!storage) return;
  try {
    storage.removeItem(LEGACY_THEME_STORAGE_KEY);
    storage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors in private or restricted environments
  }
}

/**
 * Applies explicit light/dark mode to `document`, updating `<meta name="color-scheme">`
 * and `<meta name="theme-color">` so mobile browsers never auto-darken light pages.
 */
export function applyThemeMetadata(doc: Document, isDark: boolean): void {
  const root = doc.documentElement;
  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const colorSchemeMeta = doc.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.content = isDark ? 'dark' : 'only light';
  }

  const themeColorMeta = doc.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = isDark ? '#0A0A0A' : '#FFFFFF';
  }
}
