import { clsx, type ClassValue } from 'clsx';
import type { Poem } from './types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPoemDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function firstLines(content: string, count = 3) {
  const lines = content.split('\n').filter((l) => l.trim() !== '');
  return lines.slice(0, count).join('\n');
}

export function readTimeMinutes(content: string) {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 90));
}

export function sortPoems(poems: Poem[], sort: 'newest' | 'popular') {
  const copy = [...poems];
  if (sort === 'popular') {
    copy.sort((a, b) => b.baseLikes - a.baseLikes);
  } else {
    copy.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  }
  return copy;
}
