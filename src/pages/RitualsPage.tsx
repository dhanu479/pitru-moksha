import React from 'react';
import { BookOpen, CalendarCheck, Landmark } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';
import { SafeImage } from '../components/Emblem';

export const RitualsPage: React.FC = () => {
  const { lang } = useApp();

  const northSteps = [
    {
      en: 'Ganga Jal, Tulsi leaf, and Panchamrit placed gently before preparation.',
      kn: 'ಸಿದ್ಧತೆಗೆ ಮುನ್ನ ಗಂಗಾಜಲ, ತುಳಸಿ ಎಲೆ ಮತ್ತು ಪಂಚಾಮೃತವನ್ನು ಶ್ರದ್ಧೆಯಿಂದ ಅರ್ಪಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      en: 'Pind Daan offerings at the residence, threshold, and cremation ground.',
      kn: 'ನಿವಾಸ, ಹೊಸ್ತಿಲು ಮತ್ತು ಸ್ಮಶಾನದಲ್ಲಿ ಪಿಂಡದಾನ ವಿಧಿಗಳನ್ನು ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      en: 'Kapal Kriya and Mukhagni led by the eldest son or designated family member.',
      kn: 'ಜ್ಯೇಷ್ಠ ಪುತ್ರ ಅಥವಾ ನಿಯೋಜಿತ ಕುಟುಂಬ ಸದಸ್ಯರಿಂದ ಕಪಾಲ ಕ್ರಿಯೆ ಮತ್ತು ಮುಖಾಗ್ನಿ.',
    },
    {
      en: 'Asthi Sanchayan on the 3rd day followed by Terahvin on the 13th day.',
      kn: '3ನೇ ದಿನದಂದು ಅಸ್ಥಿ ಸಂಚಯನ ಹಾಗೂ 13ನೇ ದಿನದಂದು ತೇರಹ್ವಿನ್ (ಶ್ರಾದ್ಧ) ನಡೆಯುತ್ತದೆ.',
    },
  ];

  const southSteps = [
    {
      en: 'Oil lamp (deepam) lit beside the head with South-facing placement per Vedic tradition.',
      kn: 'ವೈದಿಕ ಸಂಪ್ರದಾಯದಂತೆ ದಕ್ಷಿಣ ದಿಕ್ಕಿಗೆ ತಲೆಯಿಟ್ಟು ಪಕ್ಕದಲ್ಲಿ ಎಣ್ಣೆ ದೀಪವನ್ನು ಹಚ್ಚಲಾಗುತ್ತದೆ.',
    },
    {
      en: 'Darbha grass, sesame (til), and sankalpa mantras chanted by the purohit.',
      kn: 'ಪುರೋಹಿತರಿಂದ ದರ್ಭೆ ಹುಲ್ಲು, ಎಳ್ಳು ಮತ್ತು ಸಂಕಲ್ಪ ಮಂತ್ರೋಚ್ಚಾರಣೆ.',
    },
    {
      en: 'Ceremonial Pallakki (ಪಲ್ಲಕ್ಕಿ) or bier procession with traditional floral garlands.',
      kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಹೂವಿನ ಹಾರಗಳೊಂದಿಗೆ ಅಲಂಕೃತ ಪಲ್ಲಕ್ಕಿ ಅಥವಾ ಚಟ್ಟದ ಯಾತ್ರೆ.',
    },
    {
      en: 'Sanchayana on the 2nd or 3rd day, leading to 10th–13th day Vaikunta Samaradhane.',
      kn: '2ನೇ ಅಥವಾ 3ನೇ ದಿನ ಸಂಚಯನ, ನಂತರ 10–13ನೇ ದಿನದ ವೈಕುಂಠ ಸಮಾರಾಧನೆ.',
    },
  ];

  const guidanceCards = [
    {
      icon: BookOpen,
      title: { en: 'Role of Pandith Ji', kn: 'ಪಂಡಿತ್ ಜೀ ಅವರ ಪಾತ್ರ' },
      body: {
        en: 'Our Pandith Ji guides the family calmly through every mantra, sankalpa, and offering—explaining each step in Kannada, Hindi, Tamil, or Telugu so no one feels lost.',
        kn: 'ನಮ್ಮ ಪಂಡಿತ್ ಜೀ ಕನ್ನಡ, ಹಿಂದಿ, ತಮಿಳು ಅಥವಾ ತೆಲುಗಿನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ಮಂತ್ರ, ಸಂಕಲ್ಪ ಮತ್ತು ವಿಧಿಯನ್ನು ವಿವರಿಸುತ್ತಾ ಕುಟುಂಬಕ್ಕೆ ಶಾಂತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ.',
      },
    },
    {
      icon: Landmark,
      title: { en: 'Pooja Samagri Purpose', kn: 'ಪೂಜಾ ಸಾಮಗ್ರಿಗಳ ಮಹತ್ವ' },
      body: {
        en: 'Each item—from sesame seeds and darbha grass to sandalwood, camphor, and earthen kalash—symbolizes purification and peaceful transition of the soul.',
        kn: 'ಎಳ್ಳು, ದರ್ಭೆ ಹುಲ್ಲು, ಶ್ರೀಗಂಧ, ಕರ್ಪೂರ ಮತ್ತು ಮಣ್ಣಿನ ಕಲಶದಂತಹ ಪ್ರತಿಯೊಂದು ವಸ್ತುವೂ ಶುದ್ಧೀಕರಣ ಮತ್ತು ಆತ್ಮದ ಶಾಂತಿಯುತ ಪಯಣವನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
      },
    },
    {
      icon: CalendarCheck,
      title: { en: 'Traditional Arrangements', kn: 'ಸಾಂಪ್ರದಾಯಿಕ ವ್ಯವಸ್ಥೆಗಳು' },
      body: {
        en: 'We coordinate freezer boxes, floral Pallakki, decorated ambulances, and crematorium slot documentation so families stay together in prayer.',
        kn: 'ಕುಟುಂಬಸ್ಥರು ಒಟ್ಟಾಗಿ ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ಪಾಲ್ಗೊಳ್ಳಲು ಅನುವಾಗುವಂತೆ ಫ್ರೀಜರ್ ಬಾಕ್ಸ್, ಹೂವಿನ ಪಲ್ಲಕ್ಕಿ, ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ಸ್ಮಶಾನ ದಾಖಲೆಗಳನ್ನು ನಾವೇ ಸಂಯೋಜಿಸುತ್ತೇವೆ.',
      },
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <span className="font-body text-sm font-semibold text-secondary">
            Rituals &amp; Guidance · ವಿಧಿವಿಧಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ
          </span>
          <h1
            className="font-headline font-semibold text-on-primary text-balance leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {lang === 'kn'
              ? 'ಹಿಂದೂ ಅಂತಿಮ ವಿಧಿವಿಧಾನಗಳ ಮಾರ್ಗದರ್ಶಿ'
              : 'Understanding Hindu Last-Rites Traditions'}
          </h1>
          <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
            {lang === 'kn'
              ? 'ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಪದ್ಧತಿಗಳು, ಪಂಡಿತ್ ಜೀ ಪಾತ್ರ, ಪೂಜಾ ಸಾಮಗ್ರಿ ಮತ್ತು ಅಸ್ಥಿ ವಿಸರ್ಜನೆ ಕುರಿತು ಸ್ಪಷ್ಟ ಹಾಗೂ ಗೌರವಯುತ ಮಾರ್ಗದರ್ಶನ.'
              : 'Clear, respectful guidance on North and South Indian customs, the role of Pandith Ji, pooja samagri, and Asthi Visarjan.'}
          </p>
        </div>
      </section>

      {/* North Indian vs. South Indian Hindu Last Rites */}
      <section className="py-16 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface">
            {lang === 'kn'
              ? 'ಉತ್ತರ ಭಾರತೀಯ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತೀಯ ಅಂತಿಮ ವಿಧಿವಿಧಾನಗಳು'
              : 'North Indian vs. South Indian Last Rites'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="bg-surface-container-low border border-outline rounded-md p-6 md:p-8 flex flex-col gap-4 h-full">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {lang === 'kn' ? 'ಉತ್ತರ ಭಾರತೀಯ ಅಂತ್ಯೇಷ್ಟಿ' : 'North Indian Antyeshti'}
              </h3>
              <ul className="flex flex-col gap-3 font-body text-base text-on-surface-variant">
                {northSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="font-mono text-xs font-semibold text-secondary pt-1 shrink-0 tabular-nums"
                      aria-hidden="true"
                    >
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{step[lang]}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-surface-container-low border border-outline rounded-md p-6 md:p-8 flex flex-col gap-4 h-full">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {lang === 'kn' ? 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಅಪರ ಕರ್ಮ' : 'South Indian Apara Karma'}
              </h3>
              <ul className="flex flex-col gap-3 font-body text-base text-on-surface-variant">
                {southSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="font-mono text-xs font-semibold text-secondary pt-1 shrink-0 tabular-nums"
                      aria-hidden="true"
                    >
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{step[lang]}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Role of Pandith Ji, Pooja Samagri & Traditional Arrangements */}
      <section className="py-16 bg-surface-container border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {guidanceCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title.en}
                className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-2.5 h-full"
              >
                <Icon className="w-7 h-7 text-secondary shrink-0" aria-hidden="true" />
                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  {card.title[lang]}
                </h3>
                <p className="font-body text-base text-on-surface-variant leading-relaxed">
                  {card.body[lang]}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Asthi Visarjan Guidance */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="bg-surface-dark text-on-surface-dark border border-outline/30 rounded-lg p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center gap-4">
              <h2 className="font-headline text-3xl md:text-4xl font-semibold text-on-surface-dark">
                {lang === 'kn' ? 'ಅಸ್ಥಿ ವಿಸರ್ಜನ ಮಾರ್ಗದರ್ಶನ' : 'Asthi Visarjan Guidance'}
              </h2>
              <p className="font-body text-base text-brushed-silver leading-relaxed">
                {lang === 'kn'
                  ? 'ದಹನ ಸಂಸ್ಕಾರದ ನಂತರ ಸಂಚಯನದ ವೇಳೆ ಪವಿತ್ರ ಅಸ್ಥಿಯನ್ನು ಮಣ್ಣಿನ ಅಥವಾ ಹಿತ್ತಾಳೆಯ ಕಲಶದಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಬೆಂಗಳೂರಿನ ಕುಟುಂಬಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಶ್ರೀರಂಗಪಟ್ಟಣದ ಪಶ್ಚಿಮ ವಾಹಿನಿ (ಕಾವೇರಿ), ಸಂಗಮ (ಮೇಕೆದಾಟು), ಅಥವಾ ಕಾಶಿ/ಹರಿದ್ವಾರದಲ್ಲಿ ಅಸ್ಥಿ ವಿಸರ್ಜನೆ ನೆರವೇರಿಸುತ್ತಾರೆ.'
                  : 'Following cremation, the sacred ashes (Asthi) are gathered in an earthen or brass kalash during Sanchayana. Families in Bengaluru commonly perform Asthi Visarjan at Srirangapatna (Paschima Vahini on the Kaveri), Sangama (Mekedatu), or Varanasi/Haridwar.'}
              </p>
              <p className="font-body text-base text-brushed-silver leading-relaxed">
                {lang === 'kn'
                  ? 'ನಮ್ಮ ಸಂಯೋಜಕರು ಗೌರವಯುತ ಅಸ್ಥಿ ಸಂಗ್ರಹಣೆ, ಕಲಶ ಸಿದ್ಧತೆ ಮತ್ತು ವಿಸರ್ಜನ ವಿಧಿಗಳಿಗೆ ಪಂಡಿತ್ ಜೀ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ನೆರವು ನೀಡುತ್ತಾರೆ.'
                  : 'Our coordinators assist with respectful Asthi collection, kalash preparation, and Pandith Ji guidance for immersion rituals.'}
              </p>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={IMAGES.asthiKalash}
                alt="Brass kalash beside sacred river at dawn"
                className="w-full h-64 lg:h-full object-cover rounded-md border border-outline/30"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
