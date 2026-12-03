import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { formatTelHref, useApp } from '../context/AppContext';
import { PageRoute } from '../types/antima';
import { AntimaYatreEmblem } from './Emblem';

const NAV_ITEMS: { route: PageRoute; en: string; kn: string }[] = [
  { route: 'home', en: 'Home', kn: 'ಮುಖಪುಟ' },
  { route: 'about', en: 'About Us', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
  { route: 'services', en: 'Our Services', kn: 'ನಮ್ಮ ಸೇವೆಗಳು' },
  { route: 'rituals', en: 'Rituals & Guidance', kn: 'ವಿಧಿವಿಧಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ' },
  { route: 'gallery', en: 'Facilities & Gallery', kn: 'ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಗ್ಯಾಲರಿ' },
  { route: 'contact', en: 'Contact Us', kn: 'ಸಂಪರ್ಕಿಸಿ' },
];

export const Navbar: React.FC = () => {
  const { lang, setLang, route, navigate, contact } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (nextRoute: PageRoute) => {
    setMobileOpen(false);
    navigate(nextRoute);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-on-primary border-b border-outline/20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
        >
          <AntimaYatreEmblem className="w-10 h-10 md:w-11 md:h-11 border border-secondary/60" />
          <span className="font-headline text-lg md:text-xl font-semibold tracking-tight text-on-primary whitespace-nowrap shrink-0">
            ANTIMA YATRE
          </span>
        </button>

        {/* Zone 2: Single-Line Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`font-body text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-xs pb-1 ${
                  isActive
                    ? 'text-secondary border-b-2 border-secondary'
                    : 'text-on-primary hover:text-secondary border-b-2 border-transparent'
                }`}
              >
                {lang === 'kn' ? item.kn : item.en}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Language Switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-surface-dark border border-outline/30 p-1"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-secondary text-on-secondary'
                  : 'text-on-primary hover:text-secondary'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('kn')}
              aria-pressed={lang === 'kn'}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'kn'
                  ? 'bg-secondary text-on-secondary'
                  : 'text-on-primary hover:text-secondary'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <a
            href={formatTelHref(contact.helplineNumber)}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-secondary text-on-secondary font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'kn' ? `ಕರೆ ${contact.helplineNumber}` : `Call ${contact.helplineNumber}`}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline/30 text-on-primary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-surface-dark border-t border-outline/20 px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`text-left px-3 py-2.5 rounded font-body text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-primary text-secondary'
                      : 'text-on-primary hover:bg-primary/60 hover:text-secondary'
                  }`}
                >
                  {lang === 'kn' ? item.kn : item.en}
                </button>
              );
            })}
            <a
              href={formatTelHref(contact.helplineNumber)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                {lang === 'kn' ? `ಕರೆ ${contact.helplineNumber}` : `Call ${contact.helplineNumber}`}
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
