import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GalleryCategoryId, GalleryItem } from '../types/antima';
import { SafeImage } from '../components/Emblem';

const FILTERS: { id: GalleryCategoryId; en: string; kn: string }[] = [
  { id: 'all', en: 'All Arrangements', kn: 'ಎಲ್ಲಾ ವ್ಯವಸ್ಥೆಗಳು' },
  { id: 'transportation', en: 'Transportation', kn: 'ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ' },
  { id: 'pooja', en: 'Pooja Materials', kn: 'ಪೂಜಾ ಸಾಮಗ್ರಿ' },
  { id: 'pallakki', en: 'Pallakki Decorations', kn: 'ಪಲ್ಲಕ್ಕಿ ಅಲಂಕಾರ' },
  { id: 'cremation', en: 'Cremation Facilities', kn: 'ದಹನ ಸೌಲಭ್ಯಗಳು' },
];

export const GalleryPage: React.FC = () => {
  const { lang, gallery } = useApp();
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryId>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? gallery
      : gallery.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <span className="font-body text-sm font-semibold text-secondary">
            Facilities &amp; Gallery · ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಗ್ಯಾಲರಿ
          </span>
          <h1
            className="font-headline font-semibold text-on-primary text-balance leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {lang === 'kn'
              ? 'ನಮ್ಮ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ವ್ಯವಸ್ಥೆಗಳು'
              : 'Our Facilities & Ceremonial Arrangements'}
          </h1>
          <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
            {lang === 'kn'
              ? 'ನಮ್ಮ ಸಾಂಪ್ರದಾಯಿಕ ಸಾರಿಗೆ ವಾಹನಗಳು, ಪೂಜಾ ಸಾಮಗ್ರಿ, ಹೂವಿನ ಪಲ್ಲಕ್ಕಿ ಅಲಂಕಾರ ಮತ್ತು ಬೆಂಗಳೂರು ಸ್ಮಶಾನ ಸೌಲಭ್ಯಗಳ ಗೌರವಯುತ ದೃಶ್ಯಾವಳಿ.'
              : 'A respectful visual overview of our ceremonial transport vehicles, traditional pooja samagri, floral Pallakki decorations, and Bengaluru cremation facilities.'}
          </p>
        </div>
      </section>

      {/* Category Filter & Clean Photo Grid */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div
            className="flex flex-wrap items-center gap-2.5 border-b border-outline-variant pb-4"
            role="tablist"
            aria-label="Gallery categories"
          >
            {FILTERS.map((f) => {
              const isSelected = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-4 py-2 rounded-full font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low border border-outline text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {lang === 'kn' ? f.kn : f.en}
                </button>
              );
            })}
          </div>

          {visibleItems.length === 0 ? (
            <div className="bg-surface-container-low border border-outline rounded-md p-10 text-center">
              <p className="font-body text-base text-on-surface-variant">
                {lang === 'kn'
                  ? 'ಈ ವಿಭಾಗದಲ್ಲಿ ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ಚಿತ್ರಗಳಿಲ್ಲ.'
                  : 'No gallery items found in this category yet.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-container-low border border-outline rounded-md overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.title[lang]}
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-6 flex flex-col gap-1.5 flex-1">
                      <span className="font-body text-xs font-semibold text-on-surface-variant">
                        {item.categoryLabel[lang]}
                      </span>
                      <h2 className="font-headline text-xl font-semibold text-on-surface">
                        {item.title[lang]}
                      </h2>
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                        {item.description[lang]}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detail Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title[lang]}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-surface-container-low border border-outline rounded-lg max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title[lang]}
                className="w-full max-h-[60vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary/90 text-on-primary flex items-center justify-center hover:bg-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-1.5">
              <span className="font-body text-xs font-semibold text-secondary">
                {selectedItem.categoryLabel[lang]}
              </span>
              <h3 className="font-headline text-2xl font-semibold text-on-surface">
                {selectedItem.title[lang]}
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {selectedItem.description[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
