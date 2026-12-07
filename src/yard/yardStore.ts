import AsyncStorage from '@react-native-async-storage/async-storage';

import { yardDayKey } from './yardDays';
import type { YardBook, YardRow, YardVariety } from './yardTypes';

const STORAGE_KEY = 'mawartoto.yard.book.v1';

type YardSnapshot = {
  ready: boolean;
  book: YardBook;
};

type Listener = () => void;

let book: YardBook = { rows: [] };
let ready = false;
let snapshot: YardSnapshot = { ready, book };
const listeners = new Set<Listener>();
let hydratePromise: Promise<void> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function commit(next: YardBook, isReady: boolean) {
  book = next;
  ready = isReady;
  snapshot = { ready, book };
  listeners.forEach((listener) => listener());
}

function persist() {
  const payload = JSON.stringify(book);
  writeChain = writeChain
    .then(() => AsyncStorage.setItem(STORAGE_KEY, payload))
    .then(() => undefined)
    .catch(() => undefined);
}

function makeYardId(): string {
  return `yard-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function isVariety(value: string): value is YardVariety {
  return value === 'Climbing rose' || value === 'Damask rose' || value === 'Moss rose' || value === 'Pink bud';
}

function seedYardBook(): YardBook {
  return {
    rows: [
      {
        id: 'yard-yesterday-stem',
        dayKey: yardDayKey(-1),
        variety: 'Climbing rose',
        struck: false,
      },
    ],
  };
}

function normalizeBook(value: unknown): YardBook {
  if (!value || typeof value !== 'object' || !Array.isArray((value as YardBook).rows)) {
    return seedYardBook();
  }

  const rows: YardRow[] = [];
  for (const entry of (value as YardBook).rows) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const row = entry as Partial<YardRow>;
    if (typeof row.id !== 'string' || typeof row.dayKey !== 'string' || typeof row.variety !== 'string') {
      continue;
    }
    if (!isVariety(row.variety)) {
      continue;
    }
    rows.push({
      id: row.id,
      dayKey: row.dayKey,
      variety: row.variety,
      struck: Boolean(row.struck),
    });
  }

  return { rows };
}

export function subscribeYardBook(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getYardSnapshot(): YardSnapshot {
  return snapshot;
}

export function hydrateYardBook(): Promise<void> {
  if (!hydratePromise) {
    hydratePromise = loadYardBook();
  }
  return hydratePromise;
}

async function loadYardBook(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      commit(seedYardBook(), true);
      persist();
      return;
    }
    commit(normalizeBook(JSON.parse(raw) as unknown), true);
  } catch {
    commit(seedYardBook(), true);
  }
}

export function appendYardPlanting(variety: YardVariety, dayKey: string): YardRow {
  const row: YardRow = {
    id: makeYardId(),
    dayKey,
    variety,
    struck: false,
  };
  commit({ rows: [row, ...book.rows] }, ready);
  persist();
  return row;
}

export function strikeStandingOnDay(dayKey: string): YardRow | null {
  const index = book.rows.findIndex((row) => row.dayKey === dayKey && !row.struck);
  if (index < 0) {
    return null;
  }
  const rows = book.rows.slice();
  const struck: YardRow = { ...rows[index], struck: true };
  rows[index] = struck;
  commit({ rows }, ready);
  persist();
  return struck;
}
