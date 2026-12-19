import type { AppSettings, Config, SavedSearch } from "../types";
import { defaultSettings } from "./defaultSettings";
import { parseConfig, parseSavedSearches, parseSettings } from "./validation";

const SETTINGS_STORAGE_KEY = "wdis-app-settings";
const CONFIG_STORAGE_KEY = "wdis-search-engines-config";
const BROKEN_CONFIG_STORAGE_KEY = "wdis-search-engines-config-broken";
const SAVED_SEARCHES_STORAGE_KEY = "wdis-saved-searches";

/**
 * 表示設定をローカルストレージに保存
 */
export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Failed to save settings to localStorage:", error);
  }
}

/**
 * 表示設定をローカルストレージから読み込み
 */
export function loadSettings(): AppSettings | null {
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (stored) {
      return parseSettings(JSON.parse(stored), defaultSettings);
    }
  } catch (error) {
    console.error("Failed to load settings from localStorage:", error);
  }
  return null;
}

/**
 * 検索エンジンとタブの設定をローカルストレージに保存
 */
export function saveConfig(config: Config): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error("Failed to save config to localStorage:", error);
  }
}

/**
 * 検索エンジンとタブの設定をローカルストレージから読み込み
 */
export function loadConfig(): Config | null {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (stored) {
      return parseConfig(JSON.parse(stored));
    }
  } catch (error) {
    console.error("Failed to load config from localStorage:", error);
    // 初期設定で上書きされる前に、読み込めなかったデータを退避する
    if (stored) {
      try {
        localStorage.setItem(BROKEN_CONFIG_STORAGE_KEY, stored);
      } catch (backupError) {
        console.error("Failed to back up broken config:", backupError);
      }
    }
  }
  return null;
}

/**
 * 検索ワードをローカルストレージに保存
 */
export function saveSavedSearches(searches: SavedSearch[]): void {
  try {
    localStorage.setItem(SAVED_SEARCHES_STORAGE_KEY, JSON.stringify(searches));
  } catch (error) {
    console.error("Failed to save searches to localStorage:", error);
  }
}

/**
 * 保存した検索ワードをローカルストレージから読み込み
 */
export function loadSavedSearches(): SavedSearch[] {
  try {
    const stored = localStorage.getItem(SAVED_SEARCHES_STORAGE_KEY);
    return stored ? parseSavedSearches(JSON.parse(stored)) : [];
  } catch (error) {
    console.error("Failed to load searches from localStorage:", error);
    return [];
  }
}

/**
 * 表示設定をJSON文字列としてエクスポート
 */
export function exportSettings(settings: AppSettings): string {
  return JSON.stringify(settings, null, 2);
}

/**
 * JSON文字列から表示設定をインポート
 */
export function importSettings(jsonString: string): AppSettings {
  return parseSettings(JSON.parse(jsonString), defaultSettings);
}

/**
 * 検索エンジンとタブの設定をJSON文字列としてエクスポート
 */
export function exportConfig(config: Config): string {
  return JSON.stringify(config, null, 2);
}

/**
 * JSON文字列から検索エンジンとタブの設定をインポート
 */
export function importConfig(jsonString: string): Config {
  return parseConfig(JSON.parse(jsonString));
}

/**
 * JSONファイルとしてダウンロード
 */
export function downloadJSON(data: string, filename: string): void {
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
