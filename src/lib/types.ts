export type CategoryName =
  | 'Love'
  | 'Heartbreak'
  | 'Healing'
  | 'Loneliness'
  | 'Dreams'
  | 'Friendship'
  | 'Life'
  | 'Unspoken Words';

export const CATEGORY_NAMES: CategoryName[] = [
  'Love',
  'Heartbreak',
  'Healing',
  'Loneliness',
  'Dreams',
  'Friendship',
  'Life',
  'Unspoken Words',
];

export type PoemStatus = 'published' | 'pending' | 'rejected' | 'draft';

export interface Poem {
  id: string;
  title: string;
  description?: string;
  contributorEmail?: string;
  consentToPublish?: boolean;
  content: string;
  author: string;
  authorId: string | null;
  authorType: 'owner' | 'community';
  category: CategoryName;
  publishedAt: string;
  coverImage?: string;
  baseLikes: number;
  status: PoemStatus;
  featured: boolean;
  collection: string | null;
  rejectionNote?: string;
}

export interface Comment {
  id: string;
  poemId: string;
  author: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  bio: string;
  joinedAt: string;
  avatarUrl?: string;
}

