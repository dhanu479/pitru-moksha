import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Flame,
  Headset,
  Landmark,
  MessageCircle,
  Phone,
  Snowflake,
  Truck,
} from 'lucide-react';
import {
  formatTelHref,
  formatWhatsAppHref,
  useApp,
} from '../context/AppContext';
import { IMAGES, SERVICE_CATEGORIES } from '../data/initialData';
import { ServiceCategoryId } from '../types/antima';
import { AntimaYatreEmblem, SafeImage } from '../components/Emblem';

function renderCategoryIcon(categoryId: ServiceCategoryId) {
  switch (categoryId) {
    case 'transportation':
      return <Truck className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
    case 'pooja-items':
      return <Landmark className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
    case 'religious-services':
      return <BookOpen className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
    case 'funeral-facilities':
      return <Snowflake className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
    case 'cremation-services':
      return <Flame className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
  }
}

export const HomePage: React.FC = () => {
  const { lang, navigate, services, contact, addEnquiry } = useApp();

  const [familyName, setFamilyName] = useState('');
  const [phone, setPhone] = useState('');
  const [tradition, setTradition] = useState('South Indian');
  const [area, setArea] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!familyName.trim() || !phone.trim()) {
      setErrorMsg(
        lang === 'kn'
          ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter your name and phone number so our coordinator can reach you.'
      );
      return;
    }
    setErrorMsg(null);
    try {
      const created = await addEnquiry({
        customerName: familyName,
        phone,
        requiredService: 'Quick Support Callback',
        tradition,
        location: area || 'Bengaluru',
      });
      setSubmittedId(created.id);
      setFamilyName('');
      setPhone('');
      setArea('');
    } catch {
      setErrorMsg(
        lang === 'kn'
          ? 'ವಿಚಾರಣೆ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಮ್ಮ 24/7 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.'
          : 'Unable to submit right now. Please call our 24/7 helpline directly.'
      );
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <AntimaYatreEmblem className="w-20 h-20 md:w-24 md:h-24 border-2 border-secondary" />
              <div className="flex flex-col gap-1">
                <span className="font-body text-sm font-semibold text-secondary">
                  {lang === 'kn'
                    ? 'ಬೆಂಗಳೂರಿನಲ್ಲಿ 24/7 ಗೌರವಯುತ ಹಿಂದೂ ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳು'
                    : '24/7 Compassionate Hindu Last-Rites Support · Bengaluru'}
                </span>
                <p className="font-body text-lg md:text-xl font-semibold text-on-primary">
                  ಅಂತಿಮ ಯಾತ್ರೆ — ಗೌರವ, ಶ್ರದ್ಧೆ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಸೇವೆ
                </p>
              </div>
            </div>

            <h1
              className="font-headline font-semibold text-on-primary text-balance leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              {lang === 'kn'
                ? 'ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಗೌರವಯುತ ಹಿಂದೂ ಅಂತ್ಯಕ್ರಿಯೆ ಮತ್ತು ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳು'
                : 'Dignified Hindu Funeral & Last-Rites Care Across Bengaluru'}
            </h1>

            <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
              {lang === 'kn'
                ? 'ದುಃಖದ ಸಮಯದಲ್ಲಿ, ನಮ್ಮ ಅನುಭವಿ ಪಂಡಿತ್ ಜೀ ಮತ್ತು ಸಂಯೋಜಕರು ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಸಂಪ್ರದಾಯದಂತೆ ಎಲ್ಲಾ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಶ್ರದ್ಧೆ ಮತ್ತು ಗೌರವದಿಂದ ನೆರವೇರಿಸುತ್ತಾರೆ.'
                : 'In moments of grief, our dedicated coordinators and experienced Pandith Ji handle every North and South Indian ritual arrangement with quiet reverence, clarity, and timely support.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={formatTelHref(contact.helplineNumber)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {lang === 'kn' ? `ಕರೆ ${contact.helplineNumber}` : `Call ${contact.helplineNumber}`}
                </span>
              </a>
              <a
                href={formatWhatsAppHref(contact.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-secondary text-secondary bg-surface-dark font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">WhatsApp {contact.whatsappNumber}</span>
              </a>
            </div>
          </div>

          {/* Quick Enquiry Card */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-low text-on-surface border border-outline rounded-lg p-6 md:p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                <div>
                  <h2 className="font-headline text-xl font-semibold text-on-surface">
                    {lang === 'kn' ? 'ತ್ವರಿತ ಸೇವಾ ವಿಚಾರಣೆ' : 'Quick Support Enquiry'}
                  </h2>
                  <p className="font-body text-sm text-on-surface-variant">
                    {lang === 'kn'
                      ? '15 ನಿಮಿಷಗಳಲ್ಲಿ ಸಂಯೋಜಕರಿಂದ ತಕ್ಷಣದ ಕರೆ'
                      : 'Immediate coordinator response within 15 minutes'}
                  </p>
                </div>
                <Headset className="w-7 h-7 text-secondary shrink-0" aria-hidden="true" />
              </div>

              {submittedId ? (
                <div className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-success font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>
                      {lang === 'kn' ? 'ವಿಚಾರಣೆ ದಾಖಲಾಗಿದೆ' : 'Enquiry Received'} ({submittedId})
                    </span>
                  </div>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {lang === 'kn'
                      ? 'ನಮ್ಮ ಬೆಂಗಳೂರು ಸಂಯೋಜಕರು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಾರೆ. ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ ದಯವಿಟ್ಟು ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ.'
                      : 'Our Bengaluru coordinator has received your request and will call you promptly. For immediate dispatch, please call our 24/7 helpline.'}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSubmittedId(null)}
                      className="px-4 py-2 rounded border border-primary text-primary font-semibold text-xs hover:bg-surface-container transition-colors"
                    >
                      {lang === 'kn' ? 'ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ' : 'Submit Another Request'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('contact')}
                      className="px-4 py-2 rounded bg-secondary text-on-secondary font-semibold text-xs hover:opacity-90 transition-opacity"
                    >
                      {lang === 'kn' ? 'ಪೂರ್ಣ ಬುಕಿಂಗ್ ಫಾರ್ಮ್' : 'Full Booking Form'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="flex flex-col gap-4" noValidate>
                  <label className="flex flex-col gap-1 w-full">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      {lang === 'kn' ? 'ಕುಟುಂಬ ಸದಸ್ಯರ ಹೆಸರು' : 'Family Member Name'}
                    </span>
                    <input
                      type="text"
                      value={familyName}
                      onChange={(e) => setFamilyName(e.target.value)}
                      placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Enter your name'}
                      className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1 w-full">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      {lang === 'kn' ? 'ಫೋನ್ ಸಂಖ್ಯೆ' : 'Phone Number'}
                    </span>
                    <div className="relative flex items-center">
                      <Phone
                        className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98450 00000"
                        className="w-full rounded border border-outline bg-surface-container-low pl-10 pr-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      />
                    </div>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1">
                      <span className="font-body font-semibold text-sm text-on-surface">
                        {lang === 'kn' ? 'ಸಂಪ್ರದಾಯ' : 'Ritual Tradition'}
                      </span>
                      <select
                        value={tradition}
                        onChange={(e) => setTradition(e.target.value)}
                        className="w-full rounded border border-outline bg-surface-container-low px-3.5 py-2.5 font-body text-base text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      >
                        <option value="South Indian">
                          {lang === 'kn' ? 'ದಕ್ಷಿಣ ಭಾರತೀಯ' : 'South Indian'}
                        </option>
                        <option value="North Indian">
                          {lang === 'kn' ? 'ಉತ್ತರ ಭಾರತೀಯ' : 'North Indian'}
                        </option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-body font-semibold text-sm text-on-surface">
                        {lang === 'kn' ? 'ಬೆಂಗಳೂರು ಪ್ರದೇಶ' : 'Bengaluru Area'}
                      </span>
                      <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder={lang === 'kn' ? 'ಉದಾ: ಜಯನಗರ, ಇಂದಿರಾನಗರ' : 'e.g. Jayanagar, Indiranagar'}
                        className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                      />
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="font-body text-xs font-semibold text-error" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>
                      {lang === 'kn' ? 'ತಕ್ಷಣದ ಕರೆಗೆ ವಿನಂತಿಸಿ' : 'Request Immediate Callback'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Overview of All 12 Services in 5 Categories */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline pb-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface">
                {lang === 'kn'
                  ? 'ಸಂಪೂರ್ಣ ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳು'
                  : 'Complete Last-Rites Services'}
              </h2>
              <p className="font-body text-base text-on-surface-variant max-w-prose">
                {lang === 'kn'
                  ? 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಹಿಂದೂ ಸಂಪ್ರದಾಯಗಳಿಗಾಗಿ 5 ವಿಭಾಗಗಳಲ್ಲಿ 12 ಅಗತ್ಯ ಸೇವೆಗಳು.'
                  : '12 essential services organized across 5 categories, tailored for both North and South Indian Hindu traditions in Bengaluru.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 font-body font-semibold text-sm text-primary hover:underline shrink-0 whitespace-nowrap"
            >
              <span>
                {lang === 'kn' ? 'ಎಲ್ಲಾ 12 ಸೇವೆಗಳನ್ನು ನೋಡಿ' : 'Explore All 12 Services'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICE_CATEGORIES.map((category) => {
              const catServices = services.filter((s) => s.categoryId === category.id);
              const isDark = Boolean(category.isDarkCard);

              if (category.spanTwoCols) {
                return (
                  <article
                    key={category.id}
                    className="lg:col-span-2 bg-surface-dark text-on-surface-dark border border-outline/30 rounded-md p-6 flex flex-col gap-4 h-full"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-body font-semibold text-xs text-secondary">
                        {category.code}
                      </span>
                      {renderCategoryIcon(category.id)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center flex-1">
                      <div className="flex flex-col gap-2">
                        <h3 className="font-headline text-xl font-semibold text-on-surface-dark">
                          {category.title[lang]}
                        </h3>
                        {category.summaryText && (
                          <p className="font-body text-sm text-brushed-silver leading-relaxed">
                            {category.summaryText[lang]}
                          </p>
                        )}
                        <ul className="flex flex-col gap-1.5 font-body text-base text-on-surface-dark pt-1">
                          {catServices.map((srv) => (
                            <li key={srv.id} className="flex items-center gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-secondary shrink-0"
                                aria-hidden="true"
                              />
                              <span>{srv.name[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <SafeImage
                        src={IMAGES.brassDiya}
                        alt="Ceremonial brass diya lamp"
                        className="w-full h-48 object-cover rounded border border-outline/30"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('services', { anchor: category.id })}
                      className="font-body font-semibold text-sm text-secondary hover:underline inline-flex items-center gap-1 self-start"
                    >
                      <span>{category.overviewCta[lang]}</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={category.id}
                  className={`rounded-md p-6 flex flex-col gap-4 h-full border ${
                    isDark
                      ? 'bg-surface-dark text-on-surface-dark border-outline/30'
                      : 'bg-surface-container-low text-on-surface border-outline'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-body font-semibold text-xs ${
                        isDark ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    >
                      {category.code}
                    </span>
                    {renderCategoryIcon(category.id)}
                  </div>
                  <h3
                    className={`font-headline text-xl font-semibold ${
                      isDark ? 'text-on-surface-dark' : 'text-on-surface'
                    }`}
                  >
                    {category.title[lang]}
                  </h3>
                  <ul
                    className={`flex flex-col gap-1.5 font-body text-base flex-1 ${
                      isDark ? 'text-brushed-silver' : 'text-on-surface-variant'
                    }`}
                  >
                    {catServices.map((srv) => (
                      <li key={srv.id} className="flex items-center gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-secondary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{srv.name[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => navigate('services', { anchor: category.id })}
                    className={`font-body font-semibold text-sm hover:underline inline-flex items-center gap-1 self-start ${
                      isDark ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    <span>{category.overviewCta[lang]}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Ritual Guidance Strip */}
      <section className="py-12 bg-surface-container border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2 flex flex-col gap-2">
            <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
              {lang === 'kn'
                ? 'ವಿಧಿವಿಧಾನಗಳ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಬೇಕೇ?'
                : 'Unsure About Ritual Procedures?'}
            </h2>
            <p className="font-body text-base text-on-surface-variant max-w-prose">
              {lang === 'kn'
                ? 'ಉತ್ತರ ಭಾರತೀಯ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಹಿಂದೂ ಅಂತಿಮ ವಿಧಿವಿಧಾನಗಳು, ಪೂಜಾ ಸಾಮಗ್ರಿ ಉದ್ದೇಶ ಮತ್ತು ಅಸ್ಥಿ ವಿಸರ್ಜನ ಸಂಪ್ರದಾಯಗಳ ಕುರಿತು ನಮ್ಮ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಓದಿ.'
                : 'Read our step-by-step guide comparing North Indian and South Indian Hindu last rites, pooja samagri purpose, and Asthi Visarjan traditions.'}
            </p>
          </div>
          <div className="flex md:justify-end">
            <button
              type="button"
              onClick={() => navigate('rituals')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-primary text-primary bg-surface-container-low font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-surface"
            >
              <span>
                {lang === 'kn' ? 'ವಿಧಿವಿಧಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ ನೋಡಿ' : 'View Rituals & Guidance'}
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
