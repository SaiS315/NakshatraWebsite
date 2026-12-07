import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, HashRouter, matchPath, Navigate, parsePath, Routes, Route, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import StarBackground from './components/StarBackground';
import Home from './pages/Home';
import { pageDescriptions } from './pageDescriptions';
import { pageTitles } from './pageTitles';
import './App.css';

const Competition = lazy(() => import('./pages/Competition'));
const Archive = lazy(() => import('./pages/Archive'));
const ArchiveEdition = lazy(() => import('./pages/ArchiveEdition'));
const About = lazy(() => import('./pages/About'));
const Teams = lazy(() => import('./pages/Teams'));
const Apply = lazy(() => import('./pages/Apply'));
const Sponsors = lazy(() => import('./pages/Sponsors'));

const sections = [
  { path: '/competition', Page: Competition },
  { path: '/teams', Page: Teams },
  { path: '/archive', Page: Archive },
  { path: '/archive/1.0', Page: ArchiveEdition },
  { path: '/archive/2.0', Page: ArchiveEdition },
  { path: '/sponsors', Page: Sponsors },
  { path: '/apply', Page: Apply },
  { path: '/about', Page: About },
] as const;

// Vercel serves from the domain root. GitHub Pages uses the repository base path.
const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;

const archiveRedirects = [
  { from: '/archive/2025', to: '/archive/1.0' },
  { from: '/archive/2026', to: '/archive/2.0' },
];

function HomeEntry() {
  const { pathname, hash, search } = useLocation();
  if (matchPath('/home', pathname)) {
    return <Navigate to={{ pathname: '/', search, hash }} replace />;
  }

  if (Router !== BrowserRouter || !hash.startsWith('#/')) return <Home />;

  const legacy = parsePath(hash.slice(1));
  const legacyPath = legacy.pathname ?? '';
  const archiveRedirect = archiveRedirects.find(({ from }) => matchPath(from, legacyPath));
  const section = sections.find(({ path }) => matchPath(path, legacyPath));
  const destination = archiveRedirect?.to ?? section?.path
    ?? (matchPath('/history', legacyPath) ? '/archive' : matchPath('/events', legacyPath) ? '/teams' : '/');

  return <Navigate to={{ pathname: destination, search: legacy.search ?? search, hash: legacy.hash }} replace />;
}

function SectionMetadata() {
  const { pathname } = useLocation();
  const section = sections.find(({ path }) => matchPath(path, pathname));

  useEffect(() => {
    const path = section?.path ?? '/';
    document.title = pageTitles[path];
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(path, canonical.href).href;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescriptions[section?.path ?? '/']);
  }, [section]);

  return null;
}

export default function App() {
  return (
    <Router>
      <SectionMetadata />
      <StarBackground />
      <NavBar />
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <Suspense fallback={<p className="page-wrapper text-center" role="status">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<HomeEntry />} />
            <Route path="/home" element={<HomeEntry />} />
            {sections.map(({ path, Page }) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
            {archiveRedirects.map(({ from, to }) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="/events" element={<Navigate to="/teams" replace />} />
            <Route path="/history" element={<Navigate to="/archive" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </Router>
  );
}
