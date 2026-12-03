import React from 'react';
import { useApp } from '../context/AppContext';
import { SERVICE_CATEGORIES } from '../data/initialData';
import { SafeImage } from '../components/Emblem';

const SECTION_LETTERS: Record<string, string> = {
  transportation: 'A',
  'pooja-items': 'B',
  'religious-services': 'C',
  'funeral-facilities': 'D',
  'cremation-services': 'E',
};

export const ServicesPage: React.FC = () => {
  const { lang, services, navigate } = useApp();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <span className="font-body text-sm font-semibold text-secondary">
            {lang === 'kn'
              ? '5 ವಿಭಾಗಗಳಲ್ಲಿ ಎಲ್ಲಾ 12 ಸೇವೆಗಳು · ನಮ್ಮ ಸೇವೆಗಳು'
              : 'All 12 Services in 5 Categories · ನಮ್ಮ ಸೇವೆಗಳು'}
          </span>
          <h1
            className="font-headline font-semibold text-on-primary text-balance leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {lang === 'kn'
              ? 'ನಮ್ಮ ಅಂತ್ಯಕ್ರಿಯೆ ಮತ್ತು ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳು'
              : 'Our Funeral & Last-Rites Services'}
          </h1>
          <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
            {lang === 'kn'
              ? 'ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಪ್ರತಿಯೊಂದು ವ್ಯವಸ್ಥೆಯನ್ನೂ ಶಾಂತ ವೃತ್ತಿಪರತೆ, ಸಾಂಸ್ಕೃತಿಕ ನಿಖರತೆ ಮತ್ತು 24/7 ಲಭ್ಯತೆಯೊಂದಿಗೆ ನೀಡಲಾಗುತ್ತದೆ.'
              : 'Every arrangement is delivered with calm professionalism, cultural accuracy, and 24/7 availability across Bengaluru.'}
          </p>

          {/* Quick Category Jump Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToSection(cat.id)}
                className="px-3.5 py-1.5 rounded bg-surface-dark border border-outline/30 text-xs font-semibold text-on-primary hover:border-secondary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
              >
                {SECTION_LETTERS[cat.id]}. {cat.title[lang]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Category Sections */}
      {SERVICE_CATEGORIES.map((category, index) => {
        const catServices = services.filter((s) => s.categoryId === category.id);
        const isAltBg = index % 2 === 1;
        const gridCols = catServices.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
        const imgHeight = catServices.length === 3 ? 'h-44' : 'h-48';

        return (
          <section
            key={category.id}
            id={category.id}
            className={`py-12 scroll-mt-24 ${
              isAltBg ? 'bg-surface-container' : 'bg-surface'
            } ${index < SERVICE_CATEGORIES.length - 1 ? 'border-b border-outline-variant' : ''}`}
          >
            <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-outline pb-3">
                <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
                  {SECTION_LETTERS[category.id]}. {category.title[lang]}
                </h2>
                <span className="font-body font-semibold text-sm text-on-surface-variant tabular-nums">
                  {catServices.length}{' '}
                  {lang === 'kn' ? 'ಸೇವೆಗಳು' : 'Services'}
                </span>
              </div>

              <div className={`grid grid-cols-1 ${gridCols} gap-6 items-stretch`}>
                {catServices.map((service) => (
                  <article
                    key={service.id}
                    className="bg-surface-container-low border border-outline rounded-md overflow-hidden flex flex-col h-full"
                  >
                    {category.id === 'religious-services' ||
                    category.id === 'funeral-facilities' ? (
                      <div className="relative w-full aspect-video overflow-hidden bg-primary border-b border-outline/30">
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt}
                          fallbackTitle={service.name[lang]}
                          className={`absolute inset-0 w-full h-full object-cover ${
                            category.id === 'religious-services'
                              ? 'object-top'
                              : 'object-center'
                          }`}
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-primary/15"
                          aria-hidden="true"
                        />
                        <div className="relative z-10 h-full w-full flex items-end p-5">
                          <span className="font-headline text-xl font-semibold text-on-primary drop-shadow-sm">
                            {service.name[lang]}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.name[lang]}
                        className={`w-full ${imgHeight} object-cover`}
                      />
                    )}
                    <div className="p-6 flex flex-col gap-2 flex-1">
                      <h3 className="font-headline text-xl font-semibold text-on-surface">
                        {service.name[lang]}
                      </h3>
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed flex-1">
                        {service.description[lang]}
                      </p>
                    </div>
                    <footer className="px-6 pb-6 pt-3 border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() =>
                          navigate('contact', { serviceName: service.name.en })
                        }
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-secondary text-on-secondary font-body font-semibold text-sm hover:opacity-90 transition-opacity"
                      >
                        {lang === 'kn' ? 'ಈಗಲೇ ವಿಚಾರಿಸಿ' : 'Enquire Now'}
                      </button>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
};
