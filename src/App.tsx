import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StoreProvider, useStore } from '@/lib/store';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import HomePage from '@/pages/HomePage';
import ExplorePage from '@/pages/ExplorePage';
import CollectionsPage from '@/pages/CollectionsPage';
import PoemPage from '@/pages/PoemPage';
import CommunityPage from '@/pages/CommunityPage';
import WritePage from '@/pages/WritePage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import ProfilePage from '@/pages/ProfilePage';
import LibraryPage from '@/pages/LibraryPage';
import DashboardPage from '@/pages/DashboardPage';
import InfoPage from '@/pages/InfoPage';
import MyPoemsPage from '@/pages/MyPoemsPage';
import AboutPage from '@/pages/AboutPage';
import ResetPasswordPage from '@/pages/ResetPasswordPage';

function ProtectedRoute({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { currentUser, loading } = useStore();

  if (loading) {
    return <p role="status" className="px-5 pt-40 pb-24 text-center font-poem italic text-charcoal-50">Opening your reading room…</p>;
  }
  if (!currentUser) return <Navigate to="/login" replace />;
  if (admin && !currentUser.isAdmin) return <Navigate to="/" replace />;
  return children;
}

function StorageNotice() {
  const { storageError } = useStore();
  if (!storageError) return null;
  return (
    <p role="alert" className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-sans text-sm text-red-800 shadow-lift">
      {storageError}
    </p>
  );
}

function AppContent() {
  const location = useLocation();
  const { loading } = useStore();

  const bare = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/reset-password';
  useEffect(() => {
    if (location.pathname.startsWith('/poem/')) return;
    const titles: Record<string, string> = {
      '/': 'Between the Lines | Poems by Nasreen',
      '/my-poems': 'My Poems | Between the Lines',
      '/about': 'About the Author | Between the Lines',
      '/community': 'Community Poems | Between the Lines',
      '/write': 'Write a Poem | Between the Lines',
      '/explore': 'Explore Poems | Between the Lines',
      '/collections': 'Collections | Between the Lines',
      '/login': 'Sign In | Between the Lines',
      '/signup': 'Join | Between the Lines',
      '/profile': 'My Profile | Between the Lines',
      '/library': 'My Library | Between the Lines',
      '/dashboard': 'Editor Dashboard | Between the Lines',
    };
    const slug = location.pathname.slice(1);
    const fallbackTitle = slug ? `${slug.charAt(0).toUpperCase()}${slug.slice(1)} | Between the Lines` : titles['/'];
    document.title = titles[location.pathname] ?? fallbackTitle;
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-ivory-100">
        {!bare && <Navbar />}
        <StorageNotice />
        <main className="flex-1">
          {loading ? (
            <p role="status" className="px-5 pt-40 pb-24 text-center font-poem italic text-charcoal-50">
              Gathering the poems…
            </p>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/my-poems" element={<MyPoemsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/collections" element={<CollectionsPage />} />
                <Route path="/poem/:id" element={<PoemPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/write" element={<WritePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                <Route path="/library" element={<ProtectedRoute><LibraryPage /></ProtectedRoute>} />
                <Route path="/dashboard" element={<ProtectedRoute admin><DashboardPage /></ProtectedRoute>} />
                <Route path="/:slug" element={<InfoPage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          )}
        </main>
        {!bare && <Footer />}
      </div>
    </>
  );
}

function App() {
  return <StoreProvider><AppContent /></StoreProvider>;
}

export default App;
