import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  INITIAL_CONTACT,
  INITIAL_GALLERY,
  INITIAL_SERVICES,
} from '../data/initialData';
import {
  ContactSettings,
  EnquiryItem,
  EnquiryStatus,
  GalleryItem,
  Language,
  PageRoute,
  ServiceItem,
} from '../types/antima';

export interface StaffAuthState {
  loading: boolean;
  configured: boolean;
  authenticated: boolean;
  email: string | null;
  adminEmailHint: string;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  route: PageRoute;
  navigate: (route: PageRoute, options?: { anchor?: string; serviceName?: string }) => void;
  preselectedService: string | null;
  setPreselectedService: (service: string | null) => void;
  services: ServiceItem[];
  updateServiceDescription: (serviceId: string, enDescription: string) => void;
  gallery: GalleryItem[];
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  enquiries: EnquiryItem[];
  enquiriesLoading: boolean;
  loadAdminEnquiries: () => Promise<void>;
  addEnquiry: (input: {
    customerName: string;
    phone: string;
    requiredService: string;
    tradition: string;
    location: string;
    preferredDateTime?: string;
    notes?: string;
  }) => Promise<{ id: string }>;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => Promise<boolean>;
  contact: ContactSettings;
  updateContact: (next: ContactSettings) => void;
  staffAuth: StaffAuthState;
  checkStaffStatus: () => Promise<void>;
  setupStaffPassword: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  loginStaff: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  logoutStaff: () => Promise<void>;
}

const STORAGE_KEYS = {
  lang: 'antima_yatre_lang_v1',
  services: 'antima_yatre_services_v1',
  gallery: 'antima_yatre_gallery_v1',
  legacyEnquiries: 'antima_yatre_enquiries_v1',
  contact: 'antima_yatre_contact_v1',
};

const ROUTE_PATH_MAP: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  rituals: '/rituals',
  gallery: '/gallery',
  contact: '/contact',
  staff: '/admin',
};

function mapSegmentToRoute(segment: string): PageRoute {
  switch (segment.toLowerCase()) {
    case 'about':
      return 'about';
    case 'services':
      return 'services';
    case 'rituals':
      return 'rituals';
    case 'gallery':
      return 'gallery';
    case 'contact':
      return 'contact';
    case 'admin':
    case 'staff':
      return 'staff';
    default:
      return 'home';
  }
}

function parseRouteFromLocation(): PageRoute {
  const pathSeg = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
  if (pathSeg) {
    return mapSegmentToRoute(pathSeg);
  }
  const hashSeg = window.location.hash.replace(/^#\/?/, '').split('#')[0].split('/')[0] || '';
  if (hashSeg) {
    return mapSegmentToRoute(hashSeg);
  }
  return 'home';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() =>
    loadFromStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [services, setServices] = useState<ServiceItem[]>(() => {
    const stored = loadFromStorage<ServiceItem[]>(STORAGE_KEYS.services, INITIAL_SERVICES);
    const storedById = new Map(stored.map((item) => [item.id, item]));
    return INITIAL_SERVICES.map((initial) => {
      const saved = storedById.get(initial.id);
      return saved ? { ...saved, image: initial.image } : initial;
    });
  });
  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    const stored = loadFromStorage<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY).filter(
      (item) => item.id !== 'gal-2'
    );
    const initialById = new Map(INITIAL_GALLERY.map((item) => [item.id, item]));
    return stored.map((item) => {
      const initial = initialById.get(item.id);
      return initial ? { ...item, image: initial.image } : item;
    });
  });
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(false);
  const [contact, setContact] = useState<ContactSettings>(() =>
    loadFromStorage<ContactSettings>(STORAGE_KEYS.contact, INITIAL_CONTACT)
  );

  // Staff auth token is held strictly in JS memory (never localStorage/sessionStorage).
  // Server-issued HttpOnly cookie maintains login across page reloads.
  const staffTokenRef = useRef<string | null>(null);
  const [staffAuth, setStaffAuth] = useState<StaffAuthState>({
    loading: true,
    configured: true,
    authenticated: false,
    email: null,
    adminEmailHint: 'dhananjaya.m.r479@gmail.com',
  });

  // Remove any legacy unauthenticated customer enquiries cached in localStorage
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.legacyEnquiries);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services));
    } catch {
      // ignore
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.gallery, JSON.stringify(gallery));
    } catch {
      // ignore
    }
  }, [gallery]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.contact, JSON.stringify(contact));
    } catch {
      // ignore
    }
  }, [contact]);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const buildAuthHeaders = useCallback((includeJson = false): Record<string, string> => {
    const headers: Record<string, string> = {
      'X-Requested-With': 'XMLHttpRequest',
    };
    if (includeJson) {
      headers['Content-Type'] = 'application/json';
    }
    if (staffTokenRef.current) {
      headers.Authorization = `Bearer ${staffTokenRef.current}`;
    }
    return headers;
  }, []);

  const checkStaffStatus = useCallback(async () => {
    setStaffAuth((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch('/api/admin/status', {
        method: 'GET',
        credentials: 'include',
        headers: buildAuthHeaders(false),
      });
      if (!res.ok) {
        setStaffAuth({
          loading: false,
          configured: true,
          authenticated: false,
          email: null,
          adminEmailHint: 'dhananjaya.m.r479@gmail.com',
        });
        return;
      }
      const data = await res.json();
      setStaffAuth({
        loading: false,
        configured: Boolean(data.configured),
        authenticated: Boolean(data.authenticated),
        email: typeof data.email === 'string' ? data.email : null,
        adminEmailHint:
          typeof data.adminEmailHint === 'string'
            ? data.adminEmailHint
            : 'dhananjaya.m.r479@gmail.com',
      });
    } catch {
      setStaffAuth((prev) => ({
        ...prev,
        loading: false,
        authenticated: false,
        email: null,
      }));
    }
  }, [buildAuthHeaders]);

  const loadAdminEnquiries = useCallback(async () => {
    setEnquiriesLoading(true);
    try {
      const res = await fetch('/api/admin/enquiries', {
        method: 'GET',
        credentials: 'include',
        headers: buildAuthHeaders(false),
      });
      if (res.status === 401) {
        staffTokenRef.current = null;
        setEnquiries([]);
        setStaffAuth((prev) => ({ ...prev, authenticated: false, email: null }));
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.enquiries)) {
          setEnquiries(data.enquiries);
        }
      }
    } finally {
      setEnquiriesLoading(false);
    }
  }, [buildAuthHeaders]);

  const setupStaffPassword = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch('/api/admin/setup', {
          method: 'POST',
          credentials: 'include',
          headers: buildAuthHeaders(true),
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          return { ok: false, error: data.error || 'Could not configure staff password.' };
        }
        if (typeof data.token === 'string') {
          staffTokenRef.current = data.token;
        }
        setStaffAuth((prev) => ({
          ...prev,
          loading: false,
          configured: true,
          authenticated: true,
          email: data.email || email.trim().toLowerCase(),
        }));
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error. Please try again.' };
      }
    },
    [buildAuthHeaders]
  );

  const loginStaff = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          credentials: 'include',
          headers: buildAuthHeaders(true),
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          return { ok: false, error: data.error || 'Invalid staff email or password.' };
        }
        if (typeof data.token === 'string') {
          staffTokenRef.current = data.token;
        }
        setStaffAuth((prev) => ({
          ...prev,
          loading: false,
          configured: true,
          authenticated: true,
          email: data.email || email.trim().toLowerCase(),
        }));
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to sign in right now. Please try again.' };
      }
    },
    [buildAuthHeaders]
  );

  const logoutStaff = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(false),
      });
    } finally {
      staffTokenRef.current = null;
      setEnquiries([]);
      setStaffAuth((prev) => ({
        ...prev,
        authenticated: false,
        email: null,
      }));
    }
  }, [buildAuthHeaders]);

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
  };

  const navigate = (
    nextRoute: PageRoute,
    options?: { anchor?: string; serviceName?: string }
  ) => {
    if (options?.serviceName) {
      setPreselectedService(options.serviceName);
    }
    setRoute(nextRoute);
    const targetPath = ROUTE_PATH_MAP[nextRoute] || '/';
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    if (options?.anchor) {
      setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const updateServiceDescription = (serviceId: string, enDescription: string) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId
          ? { ...s, description: { ...s.description, en: enDescription } }
          : s
      )
    );
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...item,
      id: `gal-${Date.now()}`,
    };
    setGallery((prev) => [newItem, ...prev]);
  };

  const addEnquiry = async (input: {
    customerName: string;
    phone: string;
    requiredService: string;
    tradition: string;
    location: string;
    preferredDateTime?: string;
    notes?: string;
  }): Promise<{ id: string }> => {
    const res = await fetch('/api/enquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        customerName: input.customerName.trim(),
        phone: input.phone.trim(),
        requiredService: input.requiredService,
        tradition: input.tradition,
        location: input.location.trim() || 'Bengaluru',
        preferredDateTime: input.preferredDateTime,
        notes: input.notes?.trim(),
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Could not submit enquiry. Please call our 24/7 helpline.');
    }

    const data = await res.json();
    return { id: String(data.id) };
  };

  const updateEnquiryStatus = async (
    id: string,
    status: EnquiryStatus
  ): Promise<boolean> => {
    try {
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: buildAuthHeaders(true),
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        staffTokenRef.current = null;
        setEnquiries([]);
        setStaffAuth((prev) => ({ ...prev, authenticated: false, email: null }));
        return false;
      }
      if (!res.ok) return false;
      const data = await res.json();
      if (data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry : item))
        );
      }
      return true;
    } catch {
      return false;
    }
  };

  const updateContact = (next: ContactSettings) => {
    setContact(next);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        route,
        navigate,
        preselectedService,
        setPreselectedService,
        services,
        updateServiceDescription,
        gallery,
        addGalleryItem,
        enquiries,
        enquiriesLoading,
        loadAdminEnquiries,
        addEnquiry,
        updateEnquiryStatus,
        contact,
        updateContact,
        staffAuth,
        checkStaffStatus,
        setupStaffPassword,
        loginStaff,
        logoutStaff,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}

export function formatTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function formatWhatsAppHref(phone: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}`;
}
