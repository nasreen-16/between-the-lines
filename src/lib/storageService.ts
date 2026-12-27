import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

export type ImageBucket = 'profile-avatars' | 'poem-covers';

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export async function uploadUserImage(
  client: SupabaseClient<Database>,
  bucket: ImageBucket,
  userId: string,
  file: File,
): Promise<string> {
  if (!allowedTypes.has(file.type)) {
    throw new Error('Choose a JPEG, PNG, or WebP image.');
  }
  const maxBytes = bucket === 'profile-avatars' ? 2 * 1024 * 1024 : 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(`The image must be ${bucket === 'profile-avatars' ? '2 MB' : '5 MB'} or smaller.`);
  }

  const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.slice('image/'.length);
  const path = `${userId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await client.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw error;

  return client.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
