import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { HomePage } from '@/pages/HomePage';
import { OpportunitiesPage } from '@/pages/OpportunitiesPage';
import { PassportPage } from '@/pages/PassportPage';
import { EventsPage } from '@/pages/EventsPage';
import { CampusPage } from '@/pages/CampusPage';
import { PartnersPage } from '@/pages/PartnersPage';
import { ImpactPage } from '@/pages/ImpactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          {/* Kavya — Core Ecosystem Home */}
          <Route path="/" element={<HomePage />} />

          {/* Neel — Features & Functionality */}
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/passport" element={<PassportPage />} />

          {/* Yash — Supporting Pages & Content */}
          <Route path="/events" element={<EventsPage />} />
          <Route path="/campus" element={<CampusPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/impact" element={<ImpactPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
