import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { formatTelHref, formatWhatsAppHref, useApp } from '../context/AppContext';
import { AntimaYatreEmblem } from './Emblem';

export const Footer: React.FC = () => {
  const { lang, navigate, contact } = useApp();

  return (
    <footer className="bg-primary text-on-primary border-t border-outline/20 py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <AntimaYatreEmblem className="w-14 h-14 border border-secondary/60" />
            <div>
              <p className="font-headline text-xl font-semibold text-on-primary">
                ANTIMA YATRE (ಅಂತಿಮ ಯಾತ್ರೆ)
              </p>
              <p className="font-body text-sm text-brushed-silver">
                {lang === 'kn'
                  ? 'ಸಾಂಪ್ರದಾಯಿಕ ಹಿಂದೂ ಅಂತ್ಯಕ್ರಿಯೆ ಮತ್ತು ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳು · ಬೆಂಗಳೂರು'
                  : 'Traditional Hindu Funeral & Last-Rites Services · Bengaluru'}
              </p>
            </div>
          </div>
          <p className="font-body text-sm text-brushed-silver max-w-md leading-relaxed">
            {lang === 'kn'
              ? 'ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಕುಟುಂಬಗಳಿಗೆ 24/7 ಕರುಣಾಮಯಿ ಸಮನ್ವಯ, ಶಾಸ್ತ್ರೋಕ್ತ ವೈದಿಕ ವಿಧಿವಿಧಾನಗಳು ಮತ್ತು ಸಂಪೂರ್ಣ ಗೌರವದೊಂದಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತಿದ್ದೇವೆ.'
              : 'Serving families across Bengaluru with 24/7 compassionate coordination, authentic Vedic rituals, and complete dignity.'}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <h3 className="font-body font-semibold text-sm text-secondary">
            {lang === 'kn' ? 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು' : 'Quick Links'}
          </h3>
          <button
            type="button"
            onClick={() => navigate('about')}
            className="font-body text-sm text-brushed-silver hover:text-on-primary transition-colors"
          >
            {lang === 'kn' ? 'ನಮ್ಮ ಬಗ್ಗೆ' : 'About Us'}
          </button>
          <button
            type="button"
            onClick={() => navigate('services')}
            className="font-body text-sm text-brushed-silver hover:text-on-primary transition-colors"
          >
            {lang === 'kn' ? 'ನಮ್ಮ ಸೇವೆಗಳು' : 'Our Services'}
          </button>
          <button
            type="button"
            onClick={() => navigate('rituals')}
            className="font-body text-sm text-brushed-silver hover:text-on-primary transition-colors"
          >
            {lang === 'kn' ? 'ವಿಧಿವಿಧಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ' : 'Rituals & Guidance'}
          </button>
          <button
            type="button"
            onClick={() => navigate('gallery')}
            className="font-body text-sm text-brushed-silver hover:text-on-primary transition-colors"
          >
            {lang === 'kn' ? 'ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಗ್ಯಾಲರಿ' : 'Facilities & Gallery'}
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="font-body text-sm text-brushed-silver hover:text-on-primary transition-colors"
          >
            {lang === 'kn' ? 'ಸಂಪರ್ಕಿಸಿ' : 'Contact Us'}
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-body font-semibold text-sm text-secondary">
            {lang === 'kn' ? '24/7 ಬೆಂಗಳೂರು ಸಹಾಯವಾಣಿ' : '24/7 Bengaluru Helpline'}
          </h3>
          <a
            href={formatTelHref(contact.helplineNumber)}
            className="font-body text-sm text-on-primary hover:text-secondary flex items-center gap-2 tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span>{contact.helplineNumber}</span>
          </a>
          <a
            href={formatWhatsAppHref(contact.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-on-primary hover:text-secondary flex items-center gap-2 tabular-nums transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span>WhatsApp: {contact.whatsappNumber}</span>
          </a>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-brushed-silver hover:text-secondary flex items-center gap-2 transition-colors"
          >
            <MapPin className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span>{lang === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡಿ' : 'View on Google Maps'}</span>
          </a>
        </div>
      </div>

      {/* Bottom Copyright Bar with Discreet Staff Link */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 mt-10 pt-5 border-t border-outline/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brushed-silver/70">
        <p className="font-body">
          © {new Date().getFullYear()} ANTIMA YATRE.{' '}
          {lang === 'kn' ? 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.' : 'All rights reserved.'}
        </p>
        <a
          href="/admin"
          onClick={(e) => {
            e.preventDefault();
            navigate('staff');
          }}
          className="font-body text-xs text-brushed-silver/50 hover:text-secondary transition-colors"
        >
          Staff
        </a>
      </div>
    </footer>
  );
};
