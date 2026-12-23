import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  applyConsent,
  buildConsentDefaultScript,
  createConsentPreferences,
  parseStoredConsent,
  readStoredConsent,
  saveStoredConsent,
  shouldLoadGtm,
  toGoogleConsentState,
} from '../src/lib/consent.ts';

const PROD_HOSTS = ['lugaratech.com.br', 'www.lugaratech.com.br'];
const GTM_ID = 'GTM-KFGZH5GX';

function createMockEnv(hostname = 'lugaratech.com.br', initialCookies = '') {
  const scripts: Array<{ src: string; async: boolean; attrs: Record<string, string> }> = [];
  const clearedCookieWrites: string[] = [];
  const store = new Map<string, string>();
  let reloadCalls = 0;

  const win = {
    dataLayer: [] as unknown[],
    location: {
      hostname,
      reload() {
        reloadCalls += 1;
      },
    },
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    },
  } as unknown as Window;

  let cookieJar = initialCookies;
  const doc = {
    get cookie() {
      return cookieJar;
    },
    set cookie(val: string) {
      clearedCookieWrites.push(val);
      const name = val.split('=')[0]?.trim();
      if (val.includes('max-age=0') && name) {
        cookieJar = cookieJar
          .split(';')
          .map((c) => c.trim())
          .filter((c) => c && !c.startsWith(`${name}=`))
          .join('; ');
      }
    },
    head: {
      appendChild(el: { src: string; async: boolean; attrs: Record<string, string> }) {
        scripts.push(el);
        return el;
      },
    },
    createElement() {
      const attrs: Record<string, string> = {};
      return {
        async: false,
        src: '',
        attrs,
        setAttribute(k: string, v: string) {
          attrs[k] = v;
        },
      };
    },
    querySelector(selector: string) {
      if (selector.includes('data-lugara-gtm')) {
        return scripts.find((s) => s.attrs['data-lugara-gtm'] === GTM_ID) ?? null;
      }
      if (selector.includes('googletagmanager.com/gtm.js')) {
        return scripts.find((s) => s.src.includes(`googletagmanager.com/gtm.js?id=${GTM_ID}`)) ?? null;
      }
      return null;
    },
    getElementsByTagName() {
      return [];
    },
  } as unknown as Document;

  return {
    win,
    doc,
    scripts,
    clearedCookieWrites,
    store,
    get reloadCalls() {
      return reloadCalls;
    },
  };
}

test('1. Primeiro acesso sem consentimento: default denied e GTM bloqueado', () => {
  const defaultScript = buildConsentDefaultScript();
  assert.match(defaultScript, /analytics_storage:'denied'/);
  assert.match(defaultScript, /ad_storage:'denied'/);
  assert.match(defaultScript, /ad_user_data:'denied'/);
  assert.match(defaultScript, /ad_personalization:'denied'/);
  assert.doesNotMatch(defaultScript, /googletagmanager\.com/);

  assert.deepEqual(toGoogleConsentState(null), {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  assert.equal(
    shouldLoadGtm({
      prefs: null,
      gtmId: GTM_ID,
      hostname: 'lugaratech.com.br',
      productionHosts: PROD_HOSTS,
      isPreviewBuild: false,
    }),
    false,
  );
});

test('2. Rejeitar todos: mantem tudo denied, nao carrega GTM e nao recarrega', () => {
  const env = createMockEnv('lugaratech.com.br');
  const prefs = createConsentPreferences({ analytics: false, marketing: false });
  saveStoredConsent(prefs, env.win.localStorage);

  const res = applyConsent(
    prefs,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
    env.win,
    env.doc,
  );

  assert.deepEqual(res.consentState, {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  assert.equal(res.gtmLoaded, false);
  assert.equal(res.shouldReload, false);
  assert.equal(env.scripts.length, 0);
  assert.equal(env.reloadCalls, 0);
});

test('3. Aceitar somente Analytics: libera apenas analytics_storage e carrega GTM 1x', () => {
  const env = createMockEnv('lugaratech.com.br');
  const prefs = createConsentPreferences({ analytics: true, marketing: false });

  const res = applyConsent(
    prefs,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
    env.win,
    env.doc,
  );

  assert.deepEqual(res.consentState, {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  assert.equal(res.gtmLoaded, true);
  assert.equal(env.scripts.length, 1);
  assert.equal(env.scripts[0].src, `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
});

test('4. Aceitar somente Marketing: libera apenas sinais de marketing e carrega GTM 1x', () => {
  const env = createMockEnv('lugaratech.com.br');
  const prefs = createConsentPreferences({ analytics: false, marketing: true });

  const res = applyConsent(
    prefs,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
    env.win,
    env.doc,
  );

  assert.deepEqual(res.consentState, {
    analytics_storage: 'denied',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  });
  assert.equal(res.gtmLoaded, true);
  assert.equal(env.scripts.length, 1);
});

test('5. Aceitar todos e re-aplicar: todos granted e sem carregamento duplicado do GTM', () => {
  const env = createMockEnv('lugaratech.com.br');
  const analyticsOnly = createConsentPreferences({ analytics: true, marketing: false });
  const acceptAll = createConsentPreferences({ analytics: true, marketing: true });

  const first = applyConsent(
    analyticsOnly,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
    env.win,
    env.doc,
  );
  const second = applyConsent(
    acceptAll,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: analyticsOnly },
    env.win,
    env.doc,
  );

  assert.equal(first.gtmLoaded, true);
  assert.equal(second.gtmLoaded, true);
  assert.deepEqual(second.consentState, {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  });
  assert.equal(env.scripts.length, 1, 'GTM container must never be injected twice');
});

test('6. Revogar consentimento: atualiza denied, limpa cookies nao essenciais e recarrega', () => {
  const env = createMockEnv(
    'lugaratech.com.br',
    '_ga=GA1.1.123; _ga_ABC123=GS1.1; _gid=GA1.2.456; _gcl_au=1.1.789; _fbp=fb.1.999; session_needed=ok',
  );
  const acceptAll = createConsentPreferences({ analytics: true, marketing: true });
  applyConsent(
    acceptAll,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
    env.win,
    env.doc,
  );

  const rejectAll = createConsentPreferences({ analytics: false, marketing: false });
  const revoked = applyConsent(
    rejectAll,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: acceptAll },
    env.win,
    env.doc,
  );

  assert.deepEqual(revoked.consentState, {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  assert.equal(revoked.shouldReload, true);
  assert.equal(env.reloadCalls, 1);
  assert.deepEqual(revoked.clearedCookies.sort(), ['_fbp', '_ga', '_ga_ABC123', '_gcl_au', '_gid']);
  assert.equal(env.doc.cookie, 'session_needed=ok');
});

test('7. Persistencia apos recarregar: salva versao/data e rejeita dados invalidos', () => {
  const env = createMockEnv('lugaratech.com.br');
  const prefs = createConsentPreferences({ analytics: true, marketing: false }, new Date('2026-12-22T23:00:00.000Z'));
  assert.equal(saveStoredConsent(prefs, env.win.localStorage), true);

  const raw = env.store.get(CONSENT_STORAGE_KEY);
  assert.ok(raw);
  const restored = readStoredConsent(env.win.localStorage);
  assert.deepEqual(restored, {
    version: CONSENT_VERSION,
    updatedAt: '2026-12-22T23:00:00.000Z',
    necessary: true,
    analytics: true,
    marketing: false,
  });

  assert.equal(parseStoredConsent('not-json'), null);
  assert.equal(
    parseStoredConsent(JSON.stringify({ version: '0.9', updatedAt: '2026-12-22T00:00:00.000Z', necessary: true, analytics: true, marketing: true })),
    null,
  );
});

test('8. Bloqueio de GTM em localhost, workers.dev e builds de preview mesmo apos aceitar tudo', () => {
  const acceptAll = createConsentPreferences({ analytics: true, marketing: true });

  for (const host of ['localhost', '127.0.0.1', 'lugaratech-landing-page.example.workers.dev', 'preview.lugaratech.com.br']) {
    const env = createMockEnv(host);
    const res = applyConsent(
      acceptAll,
      { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: false, previous: null },
      env.win,
      env.doc,
    );
    assert.equal(res.gtmLoaded, false, `GTM must be blocked on ${host}`);
    assert.equal(env.scripts.length, 0);
  }

  const prodHostPreviewBuild = createMockEnv('lugaratech.com.br');
  const previewRes = applyConsent(
    acceptAll,
    { gtmId: GTM_ID, productionHosts: PROD_HOSTS, isPreviewBuild: true, previous: null },
    prodHostPreviewBuild.win,
    prodHostPreviewBuild.doc,
  );
  assert.equal(previewRes.gtmLoaded, false);
  assert.equal(prodHostPreviewBuild.scripts.length, 0);
});

test('9. Kill-switch NEXT_PUBLIC_GTM_ENABLED=false bloqueia GTM em producao mesmo apos aceitar tudo', () => {
  const acceptAll = createConsentPreferences({ analytics: true, marketing: true });
  const env = createMockEnv('lugaratech.com.br');

  const res = applyConsent(
    acceptAll,
    {
      gtmId: GTM_ID,
      gtmEnabled: false,
      productionHosts: PROD_HOSTS,
      isPreviewBuild: false,
      previous: null,
    },
    env.win,
    env.doc,
  );

  assert.equal(res.gtmLoaded, false);
  assert.equal(env.scripts.length, 0);
  assert.deepEqual(res.consentState, {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  });
});
