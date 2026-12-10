import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { HomePage } from '@/pages/HomePage';

const OpportunitiesPage = lazy(() =>
  import('@/pages/OpportunitiesPage').then((m) => ({ default: m.OpportunitiesPage })),
);
const PassportPage = lazy(() =>
  import('@/pages/PassportPage').then((m) => ({ default: m.PassportPage })),
);
const EventsPage = lazy(() =>
  import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const CampusPage = lazy(() =>
  import('@/pages/CampusPage').then((m) => ({ default: m.CampusPage })),
);
const PartnersPage = lazy(() =>
  import('@/pages/PartnersPage').then((m) => ({ default: m.PartnersPage })),
);
const ImpactPage = lazy(() =>
  import('@/pages/ImpactPage').then((m) => ({ default: m.ImpactPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 shadow-[var(--shadow-card)]">
        <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#32D6E9]" />
        <span className="font-mono-num text-xs font-medium text-[var(--ink-secondary)]">
          Loading module...
        </span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/campus" element={<CampusPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
