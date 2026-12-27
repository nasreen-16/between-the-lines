import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Heart } from 'lucide-react';
import type { Poem } from '@/lib/types';
import { useStore } from '@/lib/store';
import { cn, firstLines, formatPoemDate } from '@/lib/utils';

interface PoemCardProps {
  poem: Poem;
  layout?: 'grid' | 'row' | 'minimal';
  index?: number;
}

export default function PoemCard({ poem, layout = 'grid', index = 0 }: PoemCardProps) {
  const { likeCount, isLiked, isBookmarked, toggleLike, toggleBookmark, currentUser } = useStore();
  const liked = isLiked(poem.id);
  const marked = isBookmarked(poem.id);

  const actionCls = 'flex items-center gap-1 text-xs text-charcoal-50 hover:text-mauve-500 transition-colors';

  const inner = (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      className={cn(
        'group relative bg-white rounded-2xl shadow-soft hover:shadow-lift transition-shadow duration-500',
        layout === 'grid' && 'p-7 flex flex-col h-full',
        layout === 'row' && 'p-7',
        layout === 'minimal' && 'p-6',
      )}
    >
      {poem.coverImage && layout === 'grid' && (
        <div className="mb-5 overflow-hidden rounded-xl aspect-[16/9]">
          <img
            src={poem.coverImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex items-center gap-3 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
        <span>{poem.category}</span>
        <span className="h-px w-4 bg-mauve-300" />
        <span className="text-charcoal-50/70 normal-case tracking-normal font-normal">
          {formatPoemDate(poem.publishedAt)}
        </span>
        {poem.authorType === 'community' && (
          <span className="ml-auto rounded-full bg-blush-100 px-2 py-0.5 normal-case tracking-normal text-[10px] text-mauve-600">
            Community
          </span>
        )}
      </div>

      <h3
        className={cn(
          'font-serif font-semibold text-charcoal-300 mt-3 leading-snug',
          layout === 'minimal' ? 'text-xl' : 'text-2xl',
        )}
      >
        {poem.title}
      </h3>

      {poem.description && (
        <p className="mt-2 font-sans text-xs leading-relaxed text-charcoal-50">
          {poem.description}
        </p>
      )}

      <p className="poem-text text-sm mt-3 text-charcoal-100/90 flex-1 italic">
        {firstLines(poem.content, layout === 'minimal' ? 3 : 4)}
      </p>

      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-blush-100 pt-4">
        <p className="font-sans text-xs text-charcoal-50">
          {poem.author}
        </p>
        <div className="flex items-center gap-4">
          <button
            className={cn(actionCls, liked && 'text-mauve-500')}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleLike(poem.id);
            }}
            aria-label={liked ? 'Unlike poem' : 'Like poem'}
            disabled={!currentUser}
          >
            <Heart className={cn('h-4 w-4', liked && 'fill-mauve-400 text-mauve-400')} />
            {likeCount(poem)}
          </button>
          <button
            className={cn(actionCls, marked && 'text-mauve-500')}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(poem.id);
            }}
            aria-label={marked ? 'Remove bookmark' : 'Bookmark poem'}
            disabled={!currentUser}
          >
            <Bookmark className={cn('h-4 w-4', marked && 'fill-mauve-400 text-mauve-400')} />
          </button>
        </div>
      </div>

      <Link
        to={`/poem/${poem.id}`}
        className="absolute inset-0"
        aria-label={`Read ${poem.title}`}
      />
    </motion.article>
  );

  return inner;
}
