/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { RitualsPage } from './pages/RitualsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { StaffDashboardPage } from './pages/StaffDashboardPage';

const AppShell: React.FC = () => {
  const { route } = useApp();

  if (route === 'staff') {
    return <StaffDashboardPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Navbar />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'about' && <AboutPage />}
        {route === 'services' && <ServicesPage />}
        {route === 'rituals' && <RitualsPage />}
        {route === 'gallery' && <GalleryPage />}
        {route === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
