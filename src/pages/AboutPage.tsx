import React from 'react';
import { Clock, HeartHandshake, Landmark, Phone, ShieldCheck } from 'lucide-react';
import { formatTelHref, useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';
import { SafeImage } from '../components/Emblem';

const BENGALURU_ZONES = [
  { en: 'South Bengaluru', kn: 'ದಕ್ಷಿಣ ಬೆಂಗಳೂರು' },
  { en: 'North Bengaluru', kn: 'ಉತ್ತರ ಬೆಂಗಳೂರು' },
  { en: 'East & Whitefield', kn: 'ಪೂರ್ವ ಮತ್ತು ವೈಟ್‌ಫೀಲ್ಡ್' },
  { en: 'West & Vijayanagar', kn: 'ಪಶ್ಚಿಮ ಮತ್ತು ವಿಜಯನಗರ' },
  { en: 'Central Bengaluru', kn: 'ಮಧ್ಯ ಬೆಂಗಳೂರು' },
];

export const AboutPage: React.FC = () => {
  const { lang, contact } = useApp();

  const values = [
    {
      icon: HeartHandshake,
      title: { en: 'Compassion First', kn: 'ಕರುಣೆ ಮತ್ತು ಸಂವೇದನೆ' },
      body: {
        en: 'Calm, patient coordinators trained to support grieving families without pressure.',
        kn: 'ದುಃಖಿತ ಕುಟುಂಬಗಳಿಗೆ ಯಾವುದೇ ಒತ್ತಡವಿಲ್ಲದೆ ಶಾಂತವಾಗಿ ನೆರವು ನೀಡುವ ತರಬೇತಿ ಪಡೆದ ಸಂಯೋಜಕರು.',
      },
    },
    {
      icon: Landmark,
      title: { en: 'Vedic Authenticity', kn: 'ವೈದಿಕ ಶಾಸ್ತ್ರೋಕ್ತತೆ' },
      body: {
        en: 'Dedicated North & South Indian Pandith Ji and region-specific pooja samagri.',
        kn: 'ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಪಂಡಿತ್ ಜೀ ಹಾಗೂ ಪ್ರಾದೇಶಿಕ ಪೂಜಾ ಸಾಮಗ್ರಿಗಳ ವ್ಯವಸ್ಥೆ.',
      },
    },
    {
      icon: Clock,
      title: { en: '24/7 Punctuality', kn: '24/7 ಸಮಯಪಾಲನೆ' },
      body: {
        en: 'Round-the-clock dispatch for freezer boxes, ambulances, and cremation coordination.',
        kn: 'ಫ್ರೀಜರ್ ಬಾಕ್ಸ್, ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ಸ್ಮಶಾನ ಸಮನ್ವಯಕ್ಕಾಗಿ ದಿನದ 24 ಗಂಟೆಯೂ ಸೇವೆ.',
      },
    },
    {
      icon: ShieldCheck,
      title: { en: 'Transparent Care', kn: 'ಪಾರದರ್ಶಕ ಸೇವೆ' },
      body: {
        en: 'Clear explanations of arrangements and documentation with zero hidden surprises.',
        kn: 'ವ್ಯವಸ್ಥೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಕುರಿತು ಸ್ಪಷ್ಟ ಮಾಹಿತಿ ಹಾಗೂ ಪಾರದರ್ಶಕ ಸೇವೆ.',
      },
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <span className="font-body text-sm font-semibold text-secondary">
            About Antima Yatre · ನಮ್ಮ ಬಗ್ಗೆ
          </span>
          <h1
            className="font-headline font-semibold text-on-primary text-balance leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {lang === 'kn'
              ? 'ಕುಟುಂಬಗಳೊಂದಿಗೆ ಗೌರವ ಮತ್ತು ಸಂಪ್ರದಾಯದೊಂದಿಗೆ ನಿಲ್ಲುವ ಸೇವೆ'
              : 'Standing Beside Families with Dignity & Tradition'}
          </h1>
          <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
            {lang === 'kn'
              ? 'ಕರ್ನಾಟಕದ ಬೆಂಗಳೂರಿನಾದ್ಯಂತ ಕುಟುಂಬಗಳಿಗೆ ಶಾಂತ, ಪಾರದರ್ಶಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕವಾಗಿ ನಿಷ್ಠಾವಂತ ಹಿಂದೂ ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಸೇವೆಗಳನ್ನು ಒದಗಿಸಲು ಸ್ಥಾಪಿತವಾಗಿದೆ.'
              : 'Founded to bring calm, transparent, and culturally faithful Hindu last-rites coordination to families across Bengaluru, Karnataka.'}
          </p>
        </div>
      </section>

      {/* Mission & Dignity in Hindu Traditions */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface">
              {lang === 'kn' ? 'ನಮ್ಮ ಧ್ಯೇಯ' : 'Our Mission'}
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              {lang === 'kn'
                ? 'ಅಗಲಿಕೆಯ ಸಮಯದಲ್ಲಿ ಕುಟುಂಬಸ್ಥರು ಪ್ರಾರ್ಥನೆ, ಸ್ಮರಣೆ ಮತ್ತು ಪರಸ್ಪರ ಸಾಂತ್ವನದ ಮೇಲೆ ಗಮನಹರಿಸಬೇಕು—ವ್ಯವಸ್ಥೆಗಳ ಒತ್ತಡದಲ್ಲಲ್ಲ. ಅಂತಿಮ ಯಾತ್ರೆ ಮೊದಲ ಫೋನ್ ಕರೆಯಿಂದ ಅಸ್ಥಿ ವಿಸರ್ಜನ ಮಾರ್ಗದರ್ಶನದವರೆಗೆ ಪ್ರತಿಯೊಂದು ವಿವರವನ್ನೂ ಸಂಯೋಜಿಸುತ್ತದೆ.'
                : 'During bereavement, families should be free to focus on prayer, remembrance, and each other—never overwhelmed by logistics. Antima Yatre (ಅಂತಿಮ ಯಾತ್ರೆ) coordinates every detail from the first phone call through Asthi Visarjan guidance.'}
            </p>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              {lang === 'kn'
                ? 'ನಾವು ಉತ್ತರ ಭಾರತೀಯ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಹಿಂದೂ ಪದ್ಧತಿಗಳನ್ನು ಸಮಾನ ಭಕ್ತಿಯಿಂದ ಗೌರವಿಸುತ್ತೇವೆ. ಶಾಸ್ತ್ರೋಕ್ತ ವೈದಿಕ ಪಂಡಿತ್ ಜೀ, ಸಂಪೂರ್ಣ ಪೂಜಾ ಸಾಮಗ್ರಿ ಮತ್ತು ಗೌರವಯುತ ಸಾರಿಗೆಯನ್ನು ಒದಗಿಸುತ್ತೇವೆ.'
                : 'We honor both North Indian and South Indian Hindu customs with equal reverence, ensuring authentic Vedic Pandith Ji, complete pooja samagri, respectful transport, and clear communication at every step.'}
            </p>
          </div>
          <div className="lg:col-span-6">
            <SafeImage
              src={IMAGES.poojaSamagri}
              alt="Traditional brass pooja samagri and fresh flowers"
              className="w-full h-80 lg:h-full object-cover rounded-lg border border-outline"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-surface-container border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface">
            {lang === 'kn' ? 'ನಮ್ಮ ಮಾರ್ಗದರ್ಶಿ ಮೌಲ್ಯಗಳು' : 'Our Guiding Values'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title.en}
                  className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-2.5 h-full"
                >
                  <Icon className="w-7 h-7 text-secondary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {val.title[lang]}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {val.body[lang]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bengaluru Citywide Support */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="bg-surface-dark text-on-surface-dark border border-outline/30 rounded-lg p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-dark">
                {lang === 'kn' ? 'ಬೆಂಗಳೂರು ನಗರವ್ಯಾಪಿ ಸೇವೆ' : 'Bengaluru Citywide Support'}
              </h2>
              <p className="font-body text-base text-brushed-silver leading-relaxed">
                {lang === 'kn'
                  ? 'ನಮ್ಮ ತುರ್ತು ಸೇವಾ ತಂಡಗಳು ಜಯನಗರ, ಬಸವನಗುಡಿ, ಮಲ್ಲೇಶ್ವರಂ, ಇಂದಿರಾನಗರ, ವೈಟ್‌ಫೀಲ್ಡ್, ಯಲಹಂಕ, ಕೋರಮಂಗಲ, ರಾಜಾಜಿನಗರ, ಬನಶಂಕರಿ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ ಸೇರಿದಂತೆ ಎಲ್ಲಾ ಬಿಬಿಎಂಪಿ ವಲಯಗಳಲ್ಲಿ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತವೆ.'
                  : 'Our rapid-response teams serve every neighborhood and BBMP zone across Bengaluru—including Jayanagar, Basavanagudi, Malleswaram, Indiranagar, Whitefield, Yelahanka, Koramangala, Rajajinagar, Banashankari, and Electronic City.'}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 text-sm font-medium text-secondary">
                {BENGALURU_ZONES.map((zone, idx) => (
                  <React.Fragment key={zone.en}>
                    <span>{zone[lang]}</span>
                    {idx < BENGALURU_ZONES.length - 1 && (
                      <span aria-hidden="true" className="text-brushed-silver/50">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-4 bg-primary border border-outline/30 rounded-md p-6">
              <p className="font-headline text-xl font-semibold text-on-primary">
                {lang === 'kn' ? 'ತಕ್ಷಣದ ಸಹಾಯ ಬೇಕೇ?' : 'Need Immediate Assistance?'}
              </p>
              <p className="font-body text-sm text-brushed-silver">
                {lang === 'kn'
                  ? 'ಹಗಲು ಅಥವಾ ರಾತ್ರಿ ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಮ್ಮ ಬೆಂಗಳೂರು ಸಂಯೋಜಕರೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ.'
                  : 'Speak directly with our Bengaluru coordinator anytime, day or night.'}
              </p>
              <a
                href={formatTelHref(contact.helplineNumber)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {lang === 'kn' ? `ಕರೆ ${contact.helplineNumber}` : `Call ${contact.helplineNumber}`}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
