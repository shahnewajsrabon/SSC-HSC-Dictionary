import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import { Word, Category } from '../types';

const DB_NAME = 'vocab_master_v3.db';
const IS_WEB = Platform.OS === 'web';

export const openDatabase = async () => {
  if (IS_WEB) return null;
  return await SQLite.openDatabaseAsync(DB_NAME);
};

export const initDatabase = async () => {
  if (IS_WEB) return;
  const db = await openDatabase();
  if (!db) return;
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      word TEXT NOT NULL,
      definition TEXT,
      category TEXT NOT NULL,
      subject TEXT NOT NULL,
      chapter TEXT NOT NULL,
      synonyms TEXT,
      antonyms TEXT,
      contextual_sentence TEXT,
      difficulty TEXT,
      interval INTEGER DEFAULT 0,
      repetition INTEGER DEFAULT 0,
      efactor REAL DEFAULT 2.5,
      next_review INTEGER
    );
    CREATE INDEX IF NOT EXISTS idx_category ON words(category);
    CREATE INDEX IF NOT EXISTS idx_subject ON words(subject);
  `);
};

export const DbService = {
  async getSubjects(category: Category): Promise<string[]> {
    const db = await openDatabase();
    if (!db) return []; 
    const results = await db.getAllAsync<{ subject: string }>(
      'SELECT DISTINCT subject FROM words WHERE category = ? ORDER BY subject ASC',
      [category]
    );
    return results.map(r => r.subject);
  },

  async getChapters(category: Category, subject: string): Promise<string[]> {
    const db = await openDatabase();
    if (!db) return [];
    const results = await db.getAllAsync<{ chapter: string }>(
      'SELECT DISTINCT chapter FROM words WHERE category = ? AND subject = ? ORDER BY chapter ASC',
      [category, subject]
    );
    return results.map(r => r.chapter);
  },

  async getWordsByChapter(category: Category, subject: string, chapter: string): Promise<Word[]> {
    const db = await openDatabase();
    if (!db) return [];
    return await db.getAllAsync<Word>(
      'SELECT * FROM words WHERE category = ? AND subject = ? AND chapter = ?',
      [category, subject, chapter]
    );
  },

  async updateSRS(id: number, quality: number) {
    const db = await openDatabase();
    if (!db) return;
    const word = await db.getFirstAsync<Word>('SELECT * FROM words WHERE id = ?', [id]);
    if (!word) return;

    let { interval = 0, repetition = 0, efactor = 2.5 } = word;

    if (quality >= 3) {
      if (repetition === 0) interval = 1;
      else if (repetition === 1) interval = 6;
      else interval = Math.round(interval * efactor);
      repetition++;
    } else {
      repetition = 0;
      interval = 1;
    }

    efactor = efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (efactor < 1.3) efactor = 1.3;

    const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;

    await db.runAsync(
      'UPDATE words SET interval = ?, repetition = ?, efactor = ?, next_review = ? WHERE id = ?',
      [interval, repetition, efactor, nextReview, id]
    );
  },

  async seedData(words: Omit<Word, 'id'>[]) {
    const db = await openDatabase();
    if (!db) return;
    const count = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM words');
    if (count && count.count > 0) return;

    for (const word of words) {
      await db.runAsync(
        `INSERT INTO words (word, category, subject, chapter, synonyms, antonyms, contextual_sentence, difficulty, interval, repetition, efactor, next_review)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          word.word, word.category, word.subject, word.chapter, 
          word.synonyms, word.antonyms, word.contextual_sentence, word.difficulty,
          word.interval ?? 0, word.repetition ?? 0, word.efactor ?? 2.5, word.next_review ?? Date.now()
        ]
      );
    }
  }
};
