import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Bookmark, Check, Copy, Heart, Link2, Trash2,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { cn, formatPoemDate, readTimeMinutes, sortPoems } from '@/lib/utils';
import PoemCard from '@/components/PoemCard';
import Reveal from '@/components/Reveal';

export default function PoemPage() {
  const { id } = useParams<{ id: string }>();
  const {
    getPoem, likeCount, isLiked, isBookmarked, toggleLike, toggleBookmark,
    currentUser, publishedPoems, addComment, deleteComment, commentsForPoem,
  } = useStore();
  const poem = getPoem(id ?? '');
  const poemTitle = poem?.title;
  const poemAuthor = poem?.author;
  const collectionPath = poem?.authorType === 'community' ? '/community' : '/my-poems';

  const [copied, setCopied] = useState<'none' | 'text' | 'link'>('none');
  const [commentText, setCommentText] = useState('');
  const [copyLinkError, setCopyLinkError] = useState('');

  useEffect(() => {
    document.title = poemTitle && poemAuthor
      ? `${poemTitle} by ${poemAuthor} | Between the Lines`
      : 'Poem not found | Between the Lines';
  }, [poemTitle, poemAuthor]);

  if (!poem || poem.status !== 'published') {
    return (
      <div className="mx-auto max-w-2xl px-5 pt-40 pb-32 text-center">
        <p className="font-serif text-4xl text-charcoal-300">This page is still a blank page.</p>
        <p className="mt-4 font-poem italic text-charcoal-50">
          The poem you're looking for may have been moved, or was never written.
        </p>
        <Link
          to="/my-poems"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal-200 text-ivory-50 px-6 py-3 font-sans text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Back to poems
        </Link>
      </div>
    );
  }

  const liked = isLiked(poem.id);
  const marked = isBookmarked(poem.id);
  const related = publishedPoems
    .filter((p) => p.id !== poem.id && p.category === poem.category && p.authorType === poem.authorType)
    .slice(0, 3);
  const comments = commentsForPoem(poem.id);

  const sameCollection = sortPoems(
    publishedPoems.filter((item) => item.authorType === poem.authorType),
    'newest',
  );
  const currentIndex = sameCollection.findIndex((item) => item.id === poem.id);
  const previous = currentIndex > 0 ? sameCollection[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 ? sameCollection[currentIndex + 1] : undefined;
  const copyText = async () => {
    const text = `${poem.title}\nby ${poem.author}\n\n${poem.content}\n\n— via Between the Lines`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied('text');
    setTimeout(() => setCopied('none'), 2000);
  };

  const copyLink = async () => {
    const url = `${window.location.origin}/poem/${poem.id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      let copiedToClipboard = false;
      try {
        document.body.appendChild(textarea);
        textarea.select();
        copiedToClipboard = document.execCommand('copy');
      } catch {
        setCopyLinkError('Could not copy the link. Please copy the page address from your browser.');
        return;
      } finally {
        textarea.remove();
      }
      if (!copiedToClipboard) {
        setCopyLinkError('Could not copy the link. Please copy the page address from your browser.');
        return;
      }
    }
    setCopyLinkError('');
    setCopied('link');
    setTimeout(() => setCopied('none'), 2000);
  };

  return (
    <div className="pt-28 pb-8">
      <article className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Link
            to={collectionPath}
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest2 text-mauve-500 hover:text-mauve-400 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All poems
          </Link>

          <div className="mt-8 text-center">
            <p className="font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
              {poem.category}
              {poem.authorType === 'community' && ' · Community voice'}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold text-charcoal-300 leading-tight">
              {poem.title}
            </h1>
            <p className="mt-5 font-sans text-sm text-charcoal-50">
              by <span className="text-mauve-600 font-medium">{poem.author}</span>
              {' · '}
              {formatPoemDate(poem.publishedAt)}
              {' · '}
              {readTimeMinutes(poem.content)} min read
            </p>
            {poem.description && (
              <p className="mx-auto mt-4 max-w-xl font-poem text-lg italic text-charcoal-100">
                {poem.description}
              </p>
            )}
          </div>
        </motion.div>

        {poem.coverImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 rounded-3xl overflow-hidden shadow-lift aspect-[21/9]"
          >
            <img src={poem.coverImage} alt="" className="h-full w-full object-cover" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-12 bg-white/70 rounded-3xl border border-blush-100/70 px-6 py-12 sm:px-14 shadow-soft"
        >
          <div className="poem-text text-lg sm:text-xl text-center max-w-xl mx-auto">
            {poem.content}
          </div>
        </motion.div>

        {/* actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => currentUser && toggleLike(poem.id)}
            disabled={!currentUser}
            title={currentUser ? '' : 'Sign in to like poems'}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-sans text-sm transition-all duration-300',
              liked
                ? 'border-mauve-400 bg-blush-100 text-mauve-600'
                : 'border-blush-200 text-charcoal-100 hover:border-mauve-300',
              !currentUser && 'opacity-60 cursor-not-allowed',
            )}
          >
            <Heart className={cn('h-4 w-4', liked && 'fill-mauve-400 text-mauve-400')} />
            {likeCount(poem)} {liked ? 'loves' : 'love'}
          </button>

          <button
            onClick={() => currentUser && toggleBookmark(poem.id)}
            disabled={!currentUser}
            title={currentUser ? '' : 'Sign in to bookmark poems'}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-sans text-sm transition-all duration-300',
              marked
                ? 'border-mauve-400 bg-blush-100 text-mauve-600'
                : 'border-blush-200 text-charcoal-100 hover:border-mauve-300',
              !currentUser && 'opacity-60 cursor-not-allowed',
            )}
          >
            <Bookmark className={cn('h-4 w-4', marked && 'fill-mauve-400 text-mauve-400')} />
            {marked ? 'In your library' : 'Bookmark'}
          </button>

          <button
            onClick={copyText}
            className="inline-flex items-center gap-2 rounded-full border border-blush-200 px-5 py-2.5 font-sans text-sm text-charcoal-100 hover:border-mauve-300 transition-all duration-300"
          >
            {copied === 'text' ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
            {copied === 'text' ? 'Copied' : 'Copy text'}
          </button>

          <button
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-full border border-blush-200 px-5 py-2.5 font-sans text-sm text-charcoal-100 hover:border-mauve-300 transition-all duration-300"
          >
            {copied === 'link' ? <Check className="h-4 w-4 text-green-600" /> : <Link2 className="h-4 w-4" />}
            {copied === 'link' ? 'Link copied' : 'Copy link'}
          </button>

        </div>
        {copyLinkError && (
          <p role="alert" className="mt-3 text-center font-sans text-sm text-charcoal-50">
            {copyLinkError}
          </p>
        )}

        {/* comments */}
        <div className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-charcoal-300">
            Thoughts in the margin{' '}
            <span className="font-sans text-sm font-normal text-charcoal-50">
              ({comments.length})
            </span>
          </h2>

          {currentUser ? (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (commentText.trim()) {
                  const added = await addComment(poem.id, commentText.trim());
                  if (added) setCommentText('');
                }
              }}
              className="mt-6 flex gap-3"
            >
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                maxLength={2000}
                placeholder="Leave a kind word…"
                className="flex-1 rounded-full border border-blush-200 bg-white/80 px-5 py-3 font-sans text-sm focus:outline-none focus:border-mauve-300 focus:ring-2 focus:ring-mauve-300/20"
              />
              <button
                type="submit"
                className="rounded-full bg-charcoal-200 text-ivory-50 px-6 py-3 font-sans text-sm font-medium hover:bg-charcoal-300 transition-colors"
              >
                Send
              </button>
            </form>
          ) : (
            <p className="mt-6 font-sans text-sm text-charcoal-50">
              <Link to="/login" className="text-mauve-600 underline underline-offset-4">
                Sign in
              </Link>{' '}
              to leave a note for the poet.
            </p>
          )}

          <div className="mt-8 space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start justify-between gap-4 rounded-2xl bg-white/70 border border-blush-100/70 p-5">
                <div>
                  <p className="font-sans text-xs font-medium text-mauve-600">{c.author}</p>
                  <p className="mt-1 font-poem text-sm text-charcoal-100">{c.body}</p>
                </div>
                {currentUser?.id === c.authorId && (
                  <button
                    onClick={() => deleteComment(c.id)}
                    aria-label="Delete comment"
                    className="text-charcoal-50 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </article>

      <nav aria-label="Poem navigation" className="mx-auto mt-12 flex max-w-3xl justify-between gap-4 px-5 sm:px-8">
        {previous ? (
          <Link to={`/poem/${previous.id}`} className="group max-w-[48%] text-left">
            <span className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </span>
            <span className="mt-1 block font-serif text-lg text-charcoal-300 group-hover:text-mauve-600">{previous.title}</span>
          </Link>
        ) : <span aria-hidden="true" />}
        {next ? (
          <Link to={`/poem/${next.id}`} className="group max-w-[48%] text-right">
            <span className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-widest2 text-mauve-500">
              Next <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 block font-serif text-lg text-charcoal-300 group-hover:text-mauve-600">{next.title}</span>
          </Link>
        ) : <span aria-hidden="true" />}
      </nav>

      {/* related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8 mt-24">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-3xl font-semibold text-charcoal-300">
              More on <em className="text-mauve-500">{poem.category}</em>
            </h2>
            <Link
              to={poem.authorType === 'owner'
                ? `/my-poems?category=${encodeURIComponent(poem.category)}`
                : `/community?category=${encodeURIComponent(poem.category)}`}
              className="inline-flex items-center gap-1 font-sans text-sm text-mauve-600 hover:text-mauve-400 transition-colors"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <PoemCard key={p.id} poem={p} layout="minimal" index={i} />
            ))}
          </div>
        </section>
      )}

      <Reveal className="text-center mt-20">
        <p className="font-poem italic text-charcoal-50 text-sm">
          Thank you for reading between the lines.
        </p>
      </Reveal>
    </div>
  );
}
