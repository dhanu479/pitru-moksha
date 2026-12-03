import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  formatTelHref,
  formatWhatsAppHref,
  useApp,
} from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const {
    lang,
    contact,
    services,
    preselectedService,
    setPreselectedService,
    addEnquiry,
  } = useApp();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [requiredService, setRequiredService] = useState(
    preselectedService || 'Complete Last-Rites Package'
  );
  const [tradition, setTradition] = useState('South Indian Hindu Tradition');
  const [preferredDateTime, setPreferredDateTime] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedEnquiryId, setConfirmedEnquiryId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setRequiredService(preselectedService);
      setPreselectedService(null);
    }
  }, [preselectedService, setPreselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setErrorMsg(
        lang === 'kn'
          ? 'ದಯವಿಟ್ಟು ಗ್ರಾಹಕರ ಹೆಸರು ಮತ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter the contact name and phone number.'
      );
      return;
    }
    setErrorMsg(null);
    try {
      const created = await addEnquiry({
        customerName,
        phone,
        requiredService,
        tradition: tradition.includes('North') ? 'North Indian' : 'South Indian',
        location: location || 'Bengaluru',
        preferredDateTime,
        notes,
      });
      setConfirmedEnquiryId(created.id);
      setCustomerName('');
      setPhone('');
      setPreferredDateTime('');
      setLocation('');
      setNotes('');
    } catch {
      setErrorMsg(
        lang === 'kn'
          ? 'ವಿಚಾರಣೆ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಮ್ಮ 24/7 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ.'
          : 'Unable to submit your enquiry right now. Please call our 24/7 helpline directly.'
      );
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-primary text-on-primary py-12 md:py-16 border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-4">
          <span className="font-body text-sm font-semibold text-secondary">
            24/7 Contact &amp; Booking · ಸಂಪರ್ಕಿಸಿ
          </span>
          <h1
            className="font-headline font-semibold text-on-primary text-balance leading-tight"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
          >
            {lang === 'kn'
              ? 'ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಸೇವಾ ಬುಕಿಂಗ್ ವಿಚಾರಣೆ'
              : 'Contact Us & Service Booking Enquiry'}
          </h1>
          <p className="font-body text-base md:text-lg text-brushed-silver max-w-prose leading-relaxed">
            {lang === 'kn'
              ? 'ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ತಕ್ಷಣವೇ ನಮ್ಮ ಬೆಂಗಳೂರು ಸಂಯೋಜಕರನ್ನು ಸಂಪರ್ಕಿಸಿ, ಅಥವಾ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಮೂಲಕ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.'
              : 'Reach our Bengaluru coordinators immediately by phone or WhatsApp, or submit your arrangement details below.'}
          </p>
        </div>
      </section>

      {/* Contact Channels + Full Enquiry Form */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact & Bengaluru Coverage */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <article className="bg-surface-dark text-on-surface-dark border border-outline/30 rounded-md p-6 md:p-8 flex flex-col gap-6">
              <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface-dark">
                {lang === 'kn' ? 'ತಕ್ಷಣದ 24/7 ನೆರವು' : 'Immediate 24/7 Support'}
              </h2>
              <div className="flex flex-col gap-4">
                <a
                  href={formatTelHref(contact.helplineNumber)}
                  className="flex items-center gap-4 p-4 rounded bg-primary border border-outline/30 hover:border-secondary transition-colors duration-150"
                >
                  <Phone className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-body text-xs text-brushed-silver">
                      {lang === 'kn' ? 'ನೇರ ಕರೆ ಸಹಾಯವಾಣಿ' : 'Click-to-Call Helpline'}
                    </p>
                    <p className="font-body text-lg font-semibold text-on-primary tabular-nums">
                      {contact.helplineNumber}
                    </p>
                  </div>
                </a>

                <a
                  href={formatWhatsAppHref(contact.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded bg-primary border border-outline/30 hover:border-secondary transition-colors duration-150"
                >
                  <MessageCircle className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-body text-xs text-brushed-silver">
                      {lang === 'kn' ? 'ನೇರ ವಾಟ್ಸಾಪ್ ಬೆಂಬಲ' : 'Direct WhatsApp Support'}
                    </p>
                    <p className="font-body text-lg font-semibold text-on-primary tabular-nums">
                      {contact.whatsappNumber}
                    </p>
                  </div>
                </a>

                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded bg-primary border border-outline/30 hover:border-secondary transition-colors duration-150"
                >
                  <MapPin className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-body text-xs text-brushed-silver">
                      {lang === 'kn' ? 'ಕಚೇರಿ ವಿಳಾಸ' : 'Office Location'}
                    </p>
                    <p className="font-body text-base font-semibold text-secondary underline">
                      {lang === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'Open in Google Maps'}
                    </p>
                  </div>
                </a>
              </div>
            </article>

            <article className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-2">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {lang === 'kn' ? 'ಬೆಂಗಳೂರು ನಗರವ್ಯಾಪಿ ವ್ಯಾಪ್ತಿ' : 'Bengaluru Citywide Coverage'}
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {lang === 'kn'
                  ? 'ಬೆಂಗಳೂರು ನಗರ ಮತ್ತು ಗ್ರಾಮಾಂತರ ವಲಯಗಳ ಎಲ್ಲಾ ಆಸ್ಪತ್ರೆಗಳು, ನಿವಾಸಗಳು ಮತ್ತು ಚಿತಾಗಾರಗಳಿಗೆ ದಿನದ 24 ಗಂಟೆಯೂ ತ್ವರಿತ ಸೇವೆ ಲಭ್ಯವಿದೆ.'
                  : 'Rapid dispatch to all hospitals, residences, and crematoriums across Bengaluru Urban & Rural zones—24 hours a day, 365 days a year.'}
              </p>
            </article>
          </div>

          {/* Booking Enquiry Form */}
          <div className="lg:col-span-7 bg-surface-container-low border border-outline rounded-lg p-6 md:p-8">
            <div className="border-b border-outline-variant pb-4 mb-6">
              <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
                {lang === 'kn' ? 'ಸೇವಾ ಬುಕಿಂಗ್ ವಿಚಾರಣೆ ಫಾರ್ಮ್' : 'Service Booking Enquiry Form'}
              </h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                {lang === 'kn'
                  ? 'ನಿಮ್ಮ ಅಗತ್ಯಗಳನ್ನು ಕೆಳಗೆ ಹಂಚಿಕೊಳ್ಳಿ; ನಮ್ಮ ಸಂಯೋಜಕರು ತಕ್ಷಣವೇ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.'
                  : 'Share your requirements below and our coordinator will call you back promptly.'}
              </p>
            </div>

            {confirmedEnquiryId && (
              <div className="mb-6 bg-surface border border-outline rounded-md p-5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-success font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'kn'
                      ? `ಬುಕಿಂಗ್ ವಿಚಾರಣೆ ಸಲ್ಲಿಕೆಯಾಗಿದೆ (${confirmedEnquiryId})`
                      : `Booking Enquiry Submitted (${confirmedEnquiryId})`}
                  </span>
                </div>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'kn'
                    ? 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮ್ಮ ಬೆಂಗಳೂರು ಸಂಯೋಜಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಅವರು ಶೀಘ್ರದಲ್ಲೇ ಕರೆ ಮಾಡಲಿದ್ದಾರೆ.'
                    : 'Your arrangement details have been logged with our Bengaluru coordination desk. A coordinator will call you within 15 minutes.'}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5" noValidate>
              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಗ್ರಾಹಕರ ಹೆಸರು' : 'Customer Name'}
                </span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'kn' ? 'ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Enter full name'}
                  required
                  className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ' : 'Contact Number'}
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
                    required
                    className="w-full rounded border border-outline bg-surface-container-low pl-10 pr-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಅಗತ್ಯವಿರುವ ಸೇವೆ' : 'Required Service'}
                </span>
                <select
                  value={requiredService}
                  onChange={(e) => setRequiredService(e.target.value)}
                  className="w-full rounded border border-outline bg-surface-container-low px-3.5 py-2.5 font-body text-base text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="Complete Last-Rites Package">
                    {lang === 'kn' ? 'ಸಂಪೂರ್ಣ ಅಂತಿಮ ವಿಧಿವಿಧಾನ ಪ್ಯಾಕೇಜ್' : 'Complete Last-Rites Package'}
                  </option>
                  {services.map((srv) => (
                    <option key={srv.id} value={srv.name.en}>
                      {srv.name[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಉತ್ತರ / ದಕ್ಷಿಣ ಭಾರತೀಯ ಸಂಪ್ರದಾಯ' : 'North / South Indian Ritual Preference'}
                </span>
                <select
                  value={tradition}
                  onChange={(e) => setTradition(e.target.value)}
                  className="w-full rounded border border-outline bg-surface-container-low px-3.5 py-2.5 font-body text-base text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="South Indian Hindu Tradition">
                    {lang === 'kn' ? 'ದಕ್ಷಿಣ ಭಾರತೀಯ ಹಿಂದೂ ಸಂಪ್ರದಾಯ' : 'South Indian Hindu Tradition'}
                  </option>
                  <option value="North Indian Hindu Tradition">
                    {lang === 'kn' ? 'ಉತ್ತರ ಭಾರತೀಯ ಹಿಂದೂ ಸಂಪ್ರದಾಯ' : 'North Indian Hindu Tradition'}
                  </option>
                  <option value="Need Coordinator Guidance">
                    {lang === 'kn' ? 'ಸಂಯೋಜಕರ ಮಾರ್ಗದರ್ಶನ ಬೇಕಿದೆ' : 'Need Coordinator Guidance'}
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಆದ್ಯತೆಯ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ' : 'Preferred Date & Time'}
                </span>
                <input
                  type="datetime-local"
                  value={preferredDateTime}
                  onChange={(e) => setPreferredDateTime(e.target.value)}
                  className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಸ್ಥಳ (ಬೆಂಗಳೂರು ಪ್ರದೇಶ)' : 'Location (Bengaluru Area)'}
                </span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={lang === 'kn' ? 'ಉದಾ: ಮಲ್ಲೇಶ್ವರಂ, ವೈಟ್‌ಫೀಲ್ಡ್' : 'e.g. Malleswaram, Whitefield, Hospital Name'}
                  className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              <label className="md:col-span-2 flex flex-col gap-1.5">
                <span className="font-body font-semibold text-sm text-on-surface">
                  {lang === 'kn' ? 'ಹೆಚ್ಚುವರಿ ಅವಶ್ಯಕತೆಗಳು' : 'Additional Requirements'}
                </span>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'kn'
                      ? 'ಪಂಡಿತ್ ಜೀ ಭಾಷೆಯ ಆದ್ಯತೆ, ಚಿತಾಗಾರದ ಆಯ್ಕೆ ಅಥವಾ ವಿಶೇಷ ವ್ಯವಸ್ಥೆಗಳನ್ನು ತಿಳಿಸಿ'
                      : 'Mention language preference for Pandith Ji, crematorium preference, or special arrangements'
                  }
                  className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              {errorMsg && (
                <p className="md:col-span-2 font-body text-sm font-semibold text-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-body text-sm text-on-surface-variant">
                  {lang === 'kn'
                    ? 'ಗೌಪ್ಯ ಮತ್ತು ಗೌರವಯುತ 24/7 ಪ್ರತಿಕ್ರಿಯೆ.'
                    : 'Confidential & respectful 24/7 response.'}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm whitespace-nowrap transition-opacity duration-150 hover:opacity-90"
                >
                  <span>
                    {lang === 'kn' ? 'ಬುಕಿಂಗ್ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ' : 'Submit Booking Enquiry'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
