export const CONSENT_STORAGE_KEY = 'lugara_cookie_consent';
export const CONSENT_VERSION = '1.0';
export const CONSENT_OPEN_EVENT = 'lugara:open-cookie-preferences';
export const CONSENT_UPDATED_EVENT = 'lugara:consent-updated';

export type ConsentValue = 'granted' | 'denied';

export interface ConsentPreferences {
  version: string;
  updatedAt: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface GoogleConsentState {
  analytics_storage: ConsentValue;
  ad_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
}

export interface ApplyConsentOptions {
  gtmId: string;
  gtmEnabled?: boolean;
  productionHosts: readonly string[];
  isPreviewBuild: boolean;
  previous?: ConsentPreferences | null;
  reload?: () => void;
}

export interface ApplyConsentResult {
  consentState: GoogleConsentState;
  gtmLoaded: boolean;
  clearedCookies: string[];
  shouldReload: boolean;
}

const ANALYTICS_COOKIE_EXACT = ['_ga', '_gid', '_gat', '_clck', '_clsk'];
const ANALYTICS_COOKIE_PREFIXES = ['_ga_', '_gat_', '_hj'];
const MARKETING_COOKIE_EXACT = ['_fbp', '_fbc', '_uetsid', '_uetvid', '_ttp', '_tt_enable_cookie'];
const MARKETING_COOKIE_PREFIXES = ['_gcl_', '_uet'];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __lugaraGtmLoaded?: string;
  }
}

export function createConsentPreferences(
  choices: { analytics: boolean; marketing: boolean },
  now: Date = new Date(),
): ConsentPreferences {
  return {
    version: CONSENT_VERSION,
    updatedAt: now.toISOString(),
    necessary: true,
    analytics: Boolean(choices.analytics),
    marketing: Boolean(choices.marketing),
  };
}

export function toGoogleConsentState(
  prefs: Pick<ConsentPreferences, 'analytics' | 'marketing'> | null,
): GoogleConsentState {
  const analyticsGranted = Boolean(prefs?.analytics);
  const marketingGranted = Boolean(prefs?.marketing);
  return {
    analytics_storage: analyticsGranted ? 'granted' : 'denied',
    ad_storage: marketingGranted ? 'granted' : 'denied',
    ad_user_data: marketingGranted ? 'granted' : 'denied',
    ad_personalization: marketingGranted ? 'granted' : 'denied',
  };
}

export function parseStoredConsent(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      !parsed ||
      parsed.version !== CONSENT_VERSION ||
      parsed.necessary !== true ||
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean' ||
      typeof parsed.updatedAt !== 'string' ||
      Number.isNaN(Date.parse(parsed.updatedAt))
    ) {
      return null;
    }
    return {
      version: parsed.version,
      updatedAt: parsed.updatedAt,
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
    };
  } catch {
    return null;
  }
}

export function readStoredConsent(storage?: Pick<Storage, 'getItem'>): ConsentPreferences | null {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return null;
    return parseStoredConsent(store.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveStoredConsent(
  prefs: ConsentPreferences,
  storage?: Pick<Storage, 'setItem'>,
): boolean {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return false;
    store.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    return true;
  } catch {
    return false;
  }
}

export function isAllowedProductionHost(
  hostname: string,
  productionHosts: readonly string[],
): boolean {
  return productionHosts.includes(hostname.toLowerCase());
}

export function shouldLoadGtm(params: {
  prefs: Pick<ConsentPreferences, 'analytics' | 'marketing'> | null;
  gtmId: string;
  gtmEnabled?: boolean;
  hostname: string;
  productionHosts: readonly string[];
  isPreviewBuild: boolean;
}): boolean {
  if (params.isPreviewBuild) return false;
  if (params.gtmEnabled === false) return false;
  if (!params.gtmId.trim()) return false;
  if (!params.prefs || (!params.prefs.analytics && !params.prefs.marketing)) return false;
  return isAllowedProductionHost(params.hostname, params.productionHosts);
}

export function isRevocation(
  previous: Pick<ConsentPreferences, 'analytics' | 'marketing'> | null | undefined,
  next: Pick<ConsentPreferences, 'analytics' | 'marketing'>,
): boolean {
  if (!previous) return false;
  return (previous.analytics && !next.analytics) || (previous.marketing && !next.marketing);
}

export function ensureGtag(win: Window): (...args: unknown[]) => void {
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
  }
  return win.gtag;
}

export function isGtmLoaded(gtmId: string, win?: Window, doc?: Document): boolean {
  const w = win ?? (typeof window !== 'undefined' ? window : undefined);
  const d = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (w?.__lugaraGtmLoaded === gtmId) return true;
  if (!d) return false;
  if (d.querySelector(`script[data-lugara-gtm="${gtmId}"]`)) return true;
  if (d.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${gtmId}"]`)) return true;
  return false;
}

export function loadGtmContainer(gtmId: string, win?: Window, doc?: Document): boolean {
  const w = win ?? (typeof window !== 'undefined' ? window : undefined);
  const d = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!w || !d || !gtmId) return false;
  if (isGtmLoaded(gtmId, w, d)) return false;

  const gtag = ensureGtag(w);
  w.dataLayer!.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  gtag('js', new Date());

  const script = d.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  script.setAttribute('data-lugara-gtm', gtmId);
  const target = d.head ?? d.getElementsByTagName('script')[0]?.parentNode ?? d.documentElement;
  target.appendChild(script);
  w.__lugaraGtmLoaded = gtmId;
  return true;
}

function matchesCookieList(name: string, exact: readonly string[], prefixes: readonly string[]): boolean {
  if (exact.includes(name)) return true;
  return prefixes.some((prefix) => name.startsWith(prefix));
}

export function getCookiesToClear(
  cookieString: string,
  prefs: Pick<ConsentPreferences, 'analytics' | 'marketing'>,
): string[] {
  const names = cookieString
    .split(';')
    .map((entry) => entry.trim().split('=')[0]?.trim())
    .filter((name): name is string => Boolean(name));

  const toClear = new Set<string>();
  for (const name of names) {
    if (!prefs.analytics && matchesCookieList(name, ANALYTICS_COOKIE_EXACT, ANALYTICS_COOKIE_PREFIXES)) {
      toClear.add(name);
    }
    if (!prefs.marketing && matchesCookieList(name, MARKETING_COOKIE_EXACT, MARKETING_COOKIE_PREFIXES)) {
      toClear.add(name);
    }
  }
  return Array.from(toClear);
}

export function clearNonEssentialCookies(
  prefs: Pick<ConsentPreferences, 'analytics' | 'marketing'>,
  doc?: Document,
  hostname?: string,
): string[] {
  const d = doc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!d) return [];

  const host = hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  const names = getCookiesToClear(d.cookie || '', prefs);
  if (names.length === 0) return [];

  const domainCandidates = new Set<string>(['']);
  if (host && host !== 'localhost' && !/^\d+(\.\d+){3}$/.test(host)) {
    domainCandidates.add(host);
    domainCandidates.add(`.${host}`);
    const parts = host.split('.');
    if (parts.length >= 2) {
      const rootDomain = parts.slice(-2).join('.');
      domainCandidates.add(rootDomain);
      domainCandidates.add(`.${rootDomain}`);
    }
    if (parts.length >= 3) {
      const brRootDomain = parts.slice(-3).join('.');
      domainCandidates.add(brRootDomain);
      domainCandidates.add(`.${brRootDomain}`);
    }
  }

  for (const name of names) {
    for (const domain of domainCandidates) {
      const domainPart = domain ? `; domain=${domain}` : '';
      d.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/${domainPart}; SameSite=Lax`;
    }
  }

  return names;
}

export function applyConsent(
  prefs: ConsentPreferences,
  options: ApplyConsentOptions,
  win?: Window,
  doc?: Document,
): ApplyConsentResult {
  const w = win ?? (typeof window !== 'undefined' ? window : undefined);
  const d = doc ?? (typeof document !== 'undefined' ? document : undefined);
  const consentState = toGoogleConsentState(prefs);

  if (!w) {
    return { consentState, gtmLoaded: false, clearedCookies: [], shouldReload: false };
  }

  const gtag = ensureGtag(w);
  gtag('consent', 'update', consentState);
  w.dataLayer!.push({
    event: 'lugara_consent_update',
    consent_analytics: prefs.analytics,
    consent_marketing: prefs.marketing,
  });

  const clearedCookies = clearNonEssentialCookies(prefs, d, w.location.hostname);
  const alreadyLoaded = isGtmLoaded(options.gtmId, w, d);
  const revoked = isRevocation(options.previous, prefs);

  if (revoked && alreadyLoaded) {
    if (options.reload) {
      options.reload();
    } else if (typeof w.location?.reload === 'function') {
      w.location.reload();
    }
    return {
      consentState,
      gtmLoaded: true,
      clearedCookies,
      shouldReload: true,
    };
  }

  let gtmLoaded = alreadyLoaded;
  if (
    !alreadyLoaded &&
    shouldLoadGtm({
      prefs,
      gtmId: options.gtmId,
      gtmEnabled: options.gtmEnabled,
      hostname: w.location.hostname,
      productionHosts: options.productionHosts,
      isPreviewBuild: options.isPreviewBuild,
    })
  ) {
    gtmLoaded = loadGtmContainer(options.gtmId, w, d);
  }

  return {
    consentState,
    gtmLoaded,
    clearedCookies,
    shouldReload: false,
  };
}

export function openCookiePreferences(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
  }
}

export function buildConsentDefaultScript(): string {
  return `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted'});`;
}
