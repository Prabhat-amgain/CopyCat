import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEGACY_THEME_STORAGE_KEY,
  persistExplicitThemePreference,
  readExplicitDarkPreference,
  THEME_STORAGE_KEY,
  type StorageLike,
} from './theme';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem(key: string) {
      return map.has(key) ? (map.get(key) ?? null) : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
    removeItem(key: string) {
      map.delete(key);
    },
  };
}

test('readExplicitDarkPreference defaults to light mode and clears legacy dark OS entry', () => {
  const emptyStorage = createMemoryStorage();
  assert.equal(readExplicitDarkPreference(emptyStorage), false);

  const legacyDarkStorage = createMemoryStorage({
    [LEGACY_THEME_STORAGE_KEY]: 'dark',
  });
  assert.equal(readExplicitDarkPreference(legacyDarkStorage), false);
  assert.equal(legacyDarkStorage.getItem(LEGACY_THEME_STORAGE_KEY), null);
});

test('readExplicitDarkPreference honors explicit user dark choice only', () => {
  const darkStorage = createMemoryStorage({
    [THEME_STORAGE_KEY]: 'dark',
  });
  assert.equal(readExplicitDarkPreference(darkStorage), true);

  persistExplicitThemePreference(darkStorage, false);
  assert.equal(readExplicitDarkPreference(darkStorage), false);
  assert.equal(darkStorage.getItem(THEME_STORAGE_KEY), 'light');
});
