export interface SearchEngine {
  id: string;
  name: string;
  url: string;
  /** 新着順で検索するURL。未設定のサイトは新着順非対応として扱う */
  urlNewest?: string;
  icon?: string;
  description?: string;
}

export interface TabConfig {
  id: string;
  name: string;
  engines: SearchEngine[];
}

export interface Config {
  tabs: TabConfig[];
}

export interface AppSettings {
  theme: "light" | "dark" | "system";
  cardScale: number;
  fontSize: number;
  cardsPerRowMode: "fixed" | "auto";
  minCardsPerRow: number;
  showName: boolean;
  showDescription: boolean;
  showUrl: boolean;
}

export type SortMode = "default" | "newest";

export interface SavedSearch {
  id: string;
  query: string;
  /** ISO 8601形式の日時 */
  createdAt: string;
  lastCheckedAt?: string;
}

export interface DragItem {
  engineId: string;
  sourceTabId: string;
  index: number;
}
