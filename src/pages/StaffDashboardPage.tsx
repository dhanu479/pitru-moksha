import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/initialData';
import { EnquiryStatus, GalleryCategoryId } from '../types/antima';
import { AntimaYatreEmblem } from '../components/Emblem';

type AdminTab = 'enquiries' | 'services' | 'contacts';

const STATUS_OPTIONS: EnquiryStatus[] = [
  'Pending Call',
  'Coordinator Assigned',
  'In Progress',
  'Completed',
];

const GALLERY_CATEGORY_MAP: Record<
  Exclude<GalleryCategoryId, 'all'>,
  { labelEn: string; labelKn: string; fallbackImg: string }
> = {
  pallakki: {
    labelEn: 'Pallakki Decorations',
    labelKn: 'ಪಲ್ಲಕ್ಕಿ ಅಲಂಕಾರ',
    fallbackImg: IMAGES.floralPallakki,
  },
  transportation: {
    labelEn: 'Transportation',
    labelKn: 'ಸಾರಿಗೆ ವ್ಯವಸ್ಥೆ',
    fallbackImg: IMAGES.transportVan,
  },
  pooja: {
    labelEn: 'Pooja Materials',
    labelKn: 'ಪೂಜಾ ಸಾಮಗ್ರಿ',
    fallbackImg: IMAGES.poojaSamagri,
  },
  cremation: {
    labelEn: 'Cremation Facilities',
    labelKn: 'ದಹನ ಸೌಲಭ್ಯಗಳು',
    fallbackImg: IMAGES.cremationCourtyard,
  },
};

const StaffLoginScreen: React.FC = () => {
  const { navigate, staffAuth, loginStaff, setupStaffPassword } = useApp();
  const [email, setEmail] = useState(staffAuth.adminEmailHint || 'dhananjaya.m.r479@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (staffAuth.adminEmailHint) {
      setEmail(staffAuth.adminEmailHint);
    }
  }, [staffAuth.adminEmailHint]);

  const isFirstRunSetup = !staffAuth.configured;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both staff email and password.');
      return;
    }

    if (isFirstRunSetup) {
      if (password.length < 8) {
        setErrorMsg('Please choose a password with at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      setSubmitting(true);
      const result = await setupStaffPassword(email.trim(), password);
      setSubmitting(false);
      if (!result.ok) {
        setErrorMsg(result.error || 'Could not save staff password.');
      }
      return;
    }

    setSubmitting(true);
    const result = await loginStaff(email.trim(), password);
    setSubmitting(false);
    if (!result.ok) {
      setErrorMsg(result.error || 'Invalid staff email or password.');
    }
  };

  return (
    <div className="min-h-screen bg-primary text-on-primary flex flex-col">
      <header className="border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AntimaYatreEmblem className="w-10 h-10 md:w-11 md:h-11 border border-secondary/60" />
            <span className="font-headline text-lg md:text-xl font-semibold text-on-primary">
              ANTIMA YATRE
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-1.5 font-body text-sm font-semibold text-brushed-silver hover:text-secondary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Website</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-surface-dark border border-outline/25 rounded-lg p-8 shadow-xl flex flex-col gap-6">
          <div className="flex flex-col items-center text-center gap-3">
            <AntimaYatreEmblem className="w-16 h-16 border-2 border-secondary/70" />
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center justify-center gap-1.5 font-body text-xs font-semibold tracking-wide uppercase text-secondary">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Authorized Staff Only</span>
              </span>
              <h1 className="font-headline text-2xl md:text-3xl font-semibold text-on-primary">
                {isFirstRunSetup ? 'Set Staff Portal Password' : 'Staff Portal Sign In'}
              </h1>
              <p className="font-body text-sm text-brushed-silver leading-relaxed">
                {isFirstRunSetup
                  ? 'First-time setup: create a secure password for the authorized staff account to protect customer enquiries.'
                  : 'Sign in with your authorized ANTIMA YATRE coordinator credentials to manage enquiries and services.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-xs font-semibold text-brushed-silver">
                Staff Email
              </span>
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dhananjaya.m.r479@gmail.com"
                className="w-full rounded border border-outline/30 bg-primary px-4 py-2.5 font-body text-sm text-on-primary placeholder:text-brushed-silver/50 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-body text-xs font-semibold text-brushed-silver">
                {isFirstRunSetup ? 'Create Password (min. 8 characters)' : 'Password'}
              </span>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isFirstRunSetup ? 'new-password' : 'current-password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isFirstRunSetup ? 'Enter a strong password' : 'Enter staff password'}
                  className="w-full rounded border border-outline/30 bg-primary pl-4 pr-11 py-2.5 font-body text-sm text-on-primary placeholder:text-brushed-silver/50 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 p-1.5 text-brushed-silver hover:text-secondary transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {isFirstRunSetup && (
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-xs font-semibold text-brushed-silver">
                  Confirm Password
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full rounded border border-outline/30 bg-primary px-4 py-2.5 font-body text-sm text-on-primary placeholder:text-brushed-silver/50 focus:border-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                />
              </label>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 font-body text-xs text-red-100"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {submitting
                  ? isFirstRunSetup
                    ? 'Saving & Signing In...'
                    : 'Verifying...'
                  : isFirstRunSetup
                    ? 'Save Password & Enter Portal'
                    : 'Sign In to Staff Portal'}
              </span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

const AuthenticatedStaffDashboard: React.FC = () => {
  const {
    navigate,
    enquiries,
    enquiriesLoading,
    loadAdminEnquiries,
    updateEnquiryStatus,
    services,
    updateServiceDescription,
    addGalleryItem,
    contact,
    updateContact,
    staffAuth,
    logoutStaff,
  } = useApp();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [draftStatuses, setDraftStatuses] = useState<Record<string, EnquiryStatus>>({});
  const [savedRowId, setSavedRowId] = useState<string | null>(null);

  // Panel 2: Service description state
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    services[0]?.id || 'pallakki'
  );
  const [serviceDescInput, setServiceDescInput] = useState<string>(
    services[0]?.description.en || ''
  );
  const [serviceSavedMsg, setServiceSavedMsg] = useState(false);

  // Panel 2: Gallery upload state
  const [galleryCategory, setGalleryCategory] =
    useState<Exclude<GalleryCategoryId, 'all'>>('pallakki');
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryPreviewUrl, setGalleryPreviewUrl] = useState<string>('');
  const [galleryFileName, setGalleryFileName] = useState<string>('');
  const [gallerySavedMsg, setGallerySavedMsg] = useState(false);

  // Panel 3: Contact settings state
  const [helplineInput, setHelplineInput] = useState(contact.helplineNumber);
  const [whatsappInput, setWhatsappInput] = useState(contact.whatsappNumber);
  const [mapsUrlInput, setMapsUrlInput] = useState(contact.mapsUrl);
  const [contactSavedMsg, setContactSavedMsg] = useState(false);

  useEffect(() => {
    loadAdminEnquiries();
  }, [loadAdminEnquiries]);

  useEffect(() => {
    const found = services.find((s) => s.id === selectedServiceId);
    if (found) {
      setServiceDescInput(found.description.en);
    }
  }, [selectedServiceId, services]);

  const pendingCount = enquiries.filter((e) => e.status === 'Pending Call').length;
  const dispatchedCount = enquiries.filter(
    (e) => e.status === 'Coordinator Assigned' || e.status === 'In Progress'
  ).length;

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.customerName.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.requiredService.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleSaveRow = async (id: string, currentStatus: EnquiryStatus) => {
    const nextStatus = draftStatuses[id] ?? currentStatus;
    const ok = await updateEnquiryStatus(id, nextStatus);
    if (ok) {
      setSavedRowId(id);
      setTimeout(() => {
        setSavedRowId((prev) => (prev === id ? null : prev));
      }, 1800);
    }
  };

  const handleSaveServiceDesc = () => {
    if (!serviceDescInput.trim()) return;
    updateServiceDescription(selectedServiceId, serviceDescInput.trim());
    setServiceSavedMsg(true);
    setTimeout(() => setServiceSavedMsg(false), 2200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setGalleryFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setGalleryPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGallery = () => {
    const catMeta = GALLERY_CATEGORY_MAP[galleryCategory];
    const titleEn = galleryTitle.trim() || `${catMeta.labelEn} Arrangement`;
    addGalleryItem({
      category: galleryCategory,
      categoryLabel: { en: catMeta.labelEn, kn: catMeta.labelKn },
      title: { en: titleEn, kn: titleEn },
      description: {
        en: 'Added by Bengaluru coordination team for family reference.',
        kn: 'ಕುಟುಂಬದ ಮಾಹಿತಿಗಾಗಿ ಬೆಂಗಳೂರು ಸಂಯೋಜಕ ತಂಡದಿಂದ ಸೇರಿಸಲಾಗಿದೆ.',
      },
      image: galleryPreviewUrl || catMeta.fallbackImg,
      imageAlt: titleEn,
    });
    setGalleryTitle('');
    setGalleryPreviewUrl('');
    setGalleryFileName('');
    setGallerySavedMsg(true);
    setTimeout(() => setGallerySavedMsg(false), 2200);
  };

  const handleSaveContacts = () => {
    let safeMapsUrl = contact.mapsUrl;
    const candidateUrl = mapsUrlInput.trim();
    if (candidateUrl) {
      try {
        const parsed = new URL(candidateUrl);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
          safeMapsUrl = parsed.toString();
        }
      } catch {
        // retain existing safe URL if invalid
      }
    }
    updateContact({
      helplineNumber: helplineInput.trim() || contact.helplineNumber,
      whatsappNumber: whatsappInput.trim() || contact.whatsappNumber,
      mapsUrl: safeMapsUrl,
    });
    setMapsUrlInput(safeMapsUrl);
    setContactSavedMsg(true);
    setTimeout(() => setContactSavedMsg(false), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Staff Portal Header */}
      <header className="sticky top-0 z-50 bg-primary text-on-primary border-b border-outline/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <AntimaYatreEmblem className="w-10 h-10 md:w-11 md:h-11 border border-secondary/60" />
            <span className="font-headline text-lg md:text-xl font-semibold text-on-primary whitespace-nowrap shrink-0">
              ANTIMA YATRE · Staff Portal
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-body text-sm font-semibold text-brushed-silver hover:text-secondary flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Public Website</span>
            </button>
            <div className="hidden md:flex items-center pl-4 border-l border-outline/30 whitespace-nowrap shrink-0">
              <span className="font-body text-sm text-on-primary">
                {staffAuth.email || 'dhananjaya.m.r479@gmail.com'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => logoutStaff()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-outline/30 bg-surface-dark text-on-primary hover:border-secondary hover:text-secondary font-body text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          {/* Top Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-1">
              <span className="font-body text-xs font-semibold text-on-surface-variant">
                Active Enquiries Today
              </span>
              <span className="font-headline text-4xl font-semibold text-on-surface tabular-nums">
                {enquiries.length}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-1">
              <span className="font-body text-xs font-semibold text-on-surface-variant">
                Pending Coordinator Call
              </span>
              <span className="font-headline text-4xl font-semibold text-warning tabular-nums">
                {pendingCount}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-1">
              <span className="font-body text-xs font-semibold text-on-surface-variant">
                Dispatched Teams
              </span>
              <span className="font-headline text-4xl font-semibold text-success tabular-nums">
                {dispatchedCount}
              </span>
            </div>
            <div className="bg-surface-dark text-on-surface-dark border border-outline/30 rounded-md p-6 flex flex-col gap-1">
              <span className="font-body text-xs font-semibold text-secondary">
                Active Services Listed
              </span>
              <span className="font-headline text-4xl font-semibold text-on-surface-dark tabular-nums">
                {services.length}
              </span>
            </div>
          </div>

          {/* Navigation Tabs for Staff Controls */}
          <div
            className="flex flex-wrap items-center gap-2.5 border-b border-outline pb-4"
            role="tablist"
            aria-label="Admin sections"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'enquiries'}
              onClick={() => setActiveTab('enquiries')}
              className={`px-4 py-2 rounded font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'enquiries'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low border border-outline text-on-surface hover:bg-surface-container'
              }`}
            >
              Enquiries &amp; Status
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'services'}
              onClick={() => setActiveTab('services')}
              className={`px-4 py-2 rounded font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'services'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low border border-outline text-on-surface hover:bg-surface-container'
              }`}
            >
              Service Info &amp; Gallery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'contacts'}
              onClick={() => setActiveTab('contacts')}
              className={`px-4 py-2 rounded font-body font-semibold text-sm whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'contacts'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low border border-outline text-on-surface hover:bg-surface-container'
              }`}
            >
              Contact Details
            </button>
          </div>

          {/* Panel 1: Enquiries Table */}
          {activeTab === 'enquiries' && (
            <section className="flex flex-col gap-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <h1 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
                  Family Enquiries
                </h1>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 bg-surface-container p-1 rounded">
                    {(['All', ...STATUS_OPTIONS] as const).map((statusOpt) => (
                      <button
                        key={statusOpt}
                        type="button"
                        onClick={() => setStatusFilter(statusOpt)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          statusFilter === statusOpt
                            ? 'bg-surface-container-low text-on-surface'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {statusOpt}
                      </button>
                    ))}
                  </div>
                  <div className="relative flex items-center">
                    <Search
                      className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, ID, or area..."
                      className="rounded border border-outline bg-surface-container-low pl-9 pr-4 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-64"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full overflow-x-auto bg-surface-container-low border border-outline rounded-md">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container border-b border-outline">
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        ID
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        Customer &amp; Phone
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        Required Service
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        Tradition
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        Location
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface">
                        Status
                      </th>
                      <th scope="col" className="px-4 py-3 font-body font-semibold text-sm text-on-surface text-right">
                        Update
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {enquiriesLoading ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-8 text-center font-body text-sm text-on-surface-variant"
                        >
                          Loading family enquiries...
                        </td>
                      </tr>
                    ) : filteredEnquiries.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-8 text-center font-body text-sm text-on-surface-variant"
                        >
                          No matching family enquiries found. Clear filters or search query to view all records.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((item) => {
                        const selectedVal = draftStatuses[item.id] ?? item.status;
                        const isSaved = savedRowId === item.id;
                        return (
                          <tr key={item.id} className="hover:bg-surface">
                            <td className="px-4 py-3 font-mono text-sm text-on-surface tabular-nums whitespace-nowrap">
                              {item.id}
                            </td>
                            <td className="px-4 py-3 font-body text-sm text-on-surface">
                              <div className="font-semibold">{item.customerName}</div>
                              <div className="text-on-surface-variant tabular-nums">
                                {item.phone}
                              </div>
                            </td>
                            <td className="px-4 py-3 font-body text-sm text-on-surface-variant">
                              {item.requiredService}
                            </td>
                            <td className="px-4 py-3 font-body text-sm text-on-surface-variant whitespace-nowrap">
                              {item.tradition}
                            </td>
                            <td className="px-4 py-3 font-body text-sm text-on-surface-variant">
                              {item.location}
                            </td>
                            <td className="px-4 py-3">
                              <select
                                aria-label={`Status for ${item.id}`}
                                value={selectedVal}
                                onChange={(e) =>
                                  setDraftStatuses((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value as EnquiryStatus,
                                  }))
                                }
                                className="rounded border border-outline bg-surface-container-low px-3 py-1.5 text-xs font-semibold text-on-surface focus:border-primary focus:outline-none"
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => handleSaveRow(item.id, item.status)}
                                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded font-body font-semibold text-xs whitespace-nowrap transition-colors ${
                                  isSaved
                                    ? 'bg-success text-on-success'
                                    : 'bg-secondary text-on-secondary hover:opacity-90'
                                }`}
                              >
                                {isSaved && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                                <span>{isSaved ? 'Saved' : 'Save'}</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Panel 2: Edit Service Info & Gallery */}
          {activeTab === 'services' && (
            <section className="flex flex-col gap-4">
              <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
                Edit Service Info &amp; Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-4">
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    Update Service Description
                  </h3>
                  <label className="flex flex-col gap-1">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      Select Service
                    </span>
                    <select
                      value={selectedServiceId}
                      onChange={(e) => setSelectedServiceId(e.target.value)}
                      className="w-full rounded border border-outline bg-surface-container-low px-4 py-2 font-body text-base text-on-surface focus:border-primary focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name.en}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      Description (English)
                    </span>
                    <textarea
                      rows={3}
                      value={serviceDescInput}
                      onChange={(e) => setServiceDescInput(e.target.value)}
                      className="w-full rounded border border-outline bg-surface-container-low px-4 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveServiceDesc}
                      className="px-6 py-2.5 rounded bg-secondary text-on-secondary font-body font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      Update Service Info
                    </button>
                    {serviceSavedMsg && (
                      <span className="font-body text-xs font-semibold text-success flex items-center gap-1">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Updated on public Services page
                      </span>
                    )}
                  </div>
                </div>

                <div className="bg-surface-container-low border border-outline rounded-md p-6 flex flex-col gap-4">
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    Manage Gallery Images
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant">
                    Upload calm, respectful photographs for Transportation, Pooja Materials, Pallakki, or Cremation Facilities.
                  </p>
                  <label className="flex flex-col gap-1">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      Gallery Category
                    </span>
                    <select
                      value={galleryCategory}
                      onChange={(e) =>
                        setGalleryCategory(
                          e.target.value as Exclude<GalleryCategoryId, 'all'>
                        )
                      }
                      className="w-full rounded border border-outline bg-surface-container-low px-4 py-2 font-body text-base text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option value="pallakki">Pallakki Decorations</option>
                      <option value="transportation">Transportation</option>
                      <option value="pooja">Pooja Materials</option>
                      <option value="cremation">Cremation Facilities</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body font-semibold text-sm text-on-surface">
                      Photo Title
                    </span>
                    <input
                      type="text"
                      value={galleryTitle}
                      onChange={(e) => setGalleryTitle(e.target.value)}
                      placeholder="e.g. White Jasmine Pallakki Canopy"
                      className="w-full rounded border border-outline bg-surface-container-low px-4 py-2 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                    />
                  </label>
                  <div className="flex flex-col gap-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="font-body text-sm text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-outline file:text-xs file:font-semibold file:bg-surface file:text-on-surface hover:file:bg-surface-container"
                    />
                    {galleryFileName && (
                      <span className="font-body text-xs text-on-surface-variant">
                        Selected: {galleryFileName}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleAddGallery}
                      className="px-6 py-2.5 rounded bg-secondary text-on-secondary font-body font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      Add to Gallery
                    </button>
                    {gallerySavedMsg && (
                      <span className="font-body text-xs font-semibold text-success flex items-center gap-1">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Added to Facilities &amp; Gallery
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Panel 3: Manage Contact Details */}
          {activeTab === 'contacts' && (
            <section className="flex flex-col gap-4">
              <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface">
                Manage Public Contact Details
              </h2>
              <div className="bg-surface-container-low border border-outline rounded-md p-6 md:p-8 max-w-2xl flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-body font-semibold text-sm text-on-surface">
                    Primary 24/7 Helpline Number
                  </span>
                  <input
                    type="tel"
                    value={helplineInput}
                    onChange={(e) => setHelplineInput(e.target.value)}
                    className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface tabular-nums focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-body font-semibold text-sm text-on-surface">
                    WhatsApp Support Number
                  </span>
                  <input
                    type="tel"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-base text-on-surface tabular-nums focus:border-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-body font-semibold text-sm text-on-surface">
                    Google Maps Share URL
                  </span>
                  <input
                    type="url"
                    value={mapsUrlInput}
                    onChange={(e) => setMapsUrlInput(e.target.value)}
                    className="w-full rounded border border-outline bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleSaveContacts}
                    className="px-8 py-3 rounded bg-secondary text-on-secondary font-body font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    Save Contact Settings
                  </button>
                  {contactSavedMsg && (
                    <span className="font-body text-xs font-semibold text-success flex items-center gap-1">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Saved across public website
                    </span>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export const StaffDashboardPage: React.FC = () => {
  const { staffAuth, checkStaffStatus } = useApp();

  useEffect(() => {
    checkStaffStatus();
  }, [checkStaffStatus]);

  if (staffAuth.loading) {
    return (
      <div className="min-h-screen bg-primary text-on-primary flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <AntimaYatreEmblem className="w-14 h-14 border border-secondary/60" />
          <p className="font-body text-sm text-brushed-silver">
            Verifying staff session...
          </p>
        </div>
      </div>
    );
  }

  if (!staffAuth.authenticated) {
    return <StaffLoginScreen />;
  }

  return <AuthenticatedStaffDashboard />;
};
