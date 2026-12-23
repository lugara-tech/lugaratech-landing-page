'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CONSENT_OPEN_EVENT,
  CONSENT_UPDATED_EVENT,
  type ConsentPreferences,
  applyConsent,
  createConsentPreferences,
  readStoredConsent,
  saveStoredConsent,
} from '@/lib/consent';

interface CookieConsentProps {
  gtmId: string;
  gtmEnabled: boolean;
  productionHosts: string[];
  isPreviewBuild: boolean;
}

export default function CookieConsent({
  gtmId,
  gtmEnabled,
  productionHosts,
  isPreviewBuild,
}: CookieConsentProps) {
  const [ready, setReady] = useState(false);
  const [savedPrefs, setSavedPrefs] = useState<ConsentPreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);
  const [marketingDraft, setMarketingDraft] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setSavedPrefs(stored);
      setAnalyticsDraft(stored.analytics);
      setMarketingDraft(stored.marketing);
      setShowBanner(false);
      applyConsent(stored, { gtmId, gtmEnabled, productionHosts, isPreviewBuild, previous: null });
    } else {
      setShowBanner(true);
    }
    setReady(true);
  }, [gtmId, gtmEnabled, productionHosts, isPreviewBuild]);

  const openPreferences = useCallback(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setAnalyticsDraft(savedPrefs?.analytics ?? false);
    setMarketingDraft(savedPrefs?.marketing ?? false);
    setShowModal(true);
  }, [savedPrefs]);

  const closePreferences = useCallback(() => {
    setShowModal(false);
    if (!savedPrefs) {
      setShowBanner(true);
    }
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, [savedPrefs]);

  useEffect(() => {
    const handleOpen = () => openPreferences();
    window.addEventListener(CONSENT_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, handleOpen);
  }, [openPreferences]);

  useEffect(() => {
    if (!showModal) return;
    const modal = modalRef.current;
    if (!modal) return;

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(modal.querySelectorAll<HTMLElement>(focusableSelector));
    focusables[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePreferences();
        return;
      }
      if (event.key !== 'Tab' || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showModal, closePreferences]);

  const persistAndApply = useCallback(
    (choices: { analytics: boolean; marketing: boolean }) => {
      const next = createConsentPreferences(choices);
      saveStoredConsent(next);
      const previous = savedPrefs;
      setSavedPrefs(next);
      setAnalyticsDraft(next.analytics);
      setMarketingDraft(next.marketing);
      setShowBanner(false);
      setShowModal(false);
      window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT, { detail: next }));
      applyConsent(next, {
        gtmId,
        gtmEnabled,
        productionHosts,
        isPreviewBuild,
        previous,
      });
      requestAnimationFrame(() => {
        lastFocusedRef.current?.focus();
      });
    },
    [gtmId, gtmEnabled, productionHosts, isPreviewBuild, savedPrefs],
  );

  if (!ready) return null;

  const formattedDate = savedPrefs
    ? new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date(savedPrefs.updatedAt))
    : null;

  return (
    <>
      {showBanner && !showModal && (
        <section
          className="cookie-banner"
          role="region"
          aria-label="Preferências de privacidade e cookies"
        >
          <div className="cookie-banner-inner">
            <div className="cookie-banner-copy">
              <div className="cookie-kicker">
                <ShieldCheck size={14} aria-hidden="true" />
                PRIVACIDADE E COOKIES (LGPD)
              </div>
              <p>
                Utilizamos cookies estritamente necessários para o funcionamento básico do site.
                Cookies de <strong>analytics</strong> e <strong>marketing</strong> permanecem
                desativados por padrão e só são ativados com o seu consentimento. Saiba mais na{' '}
                <a href="/politica-de-cookies/">Política de Cookies</a> e na{' '}
                <a href="/politica-de-privacidade/">Política de Privacidade</a>.
              </p>
            </div>
            <div className="cookie-banner-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn-equal"
                onClick={() => persistAndApply({ analytics: false, marketing: false })}
              >
                Rejeitar todos
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-equal"
                onClick={() => persistAndApply({ analytics: true, marketing: true })}
              >
                Aceitar todos
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-link"
                onClick={openPreferences}
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                Personalizar preferências
              </button>
            </div>
          </div>
        </section>
      )}

      {showModal && (
        <div
          className="cookie-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreferences();
          }}
        >
          <div
            ref={modalRef}
            className="cookie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-modal-title"
            aria-describedby="cookie-modal-desc"
          >
            <div className="cookie-modal-header">
              <div>
                <div className="cookie-kicker">
                  <ShieldCheck size={14} aria-hidden="true" />
                  CENTRAL DE PRIVACIDADE
                </div>
                <h2 id="cookie-modal-title">Preferências de cookies</h2>
              </div>
              <button
                type="button"
                className="cookie-close"
                onClick={closePreferences}
                aria-label="Fechar preferências de cookies"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p id="cookie-modal-desc" className="cookie-modal-desc">
              Escolha quais categorias de cookies você autoriza neste site institucional. Categorias
              não essenciais ficam desativadas por padrão e você pode alterar ou revogar sua escolha
              a qualquer momento. Consulte a{' '}
              <a href="/politica-de-cookies/">Política de Cookies</a> e a{' '}
              <a href="/politica-de-privacidade/">Política de Privacidade</a>.
            </p>

            <div className="cookie-categories">
              <div className="cookie-category">
                <div className="cookie-category-info">
                  <div className="cookie-category-title">
                    <h3>Estritamente necessários</h3>
                    <span className="cookie-badge">Sempre ativos</span>
                  </div>
                  <p>
                    Essenciais para a entrega segura da página e para armazenar localmente a sua
                    escolha de consentimento, sem coleta de dados pessoais desnecessários.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label="Estritamente necessários (sempre ativos)"
                  disabled
                  className="cookie-switch is-on is-locked"
                >
                  <span className="cookie-switch-thumb" />
                </button>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-info">
                  <div className="cookie-category-title">
                    <h3>Analytics e desempenho</h3>
                  </div>
                  <p>
                    Permitem medir visitas e desempenho do site por meio de ferramentas de análise
                    carregadas via Google Tag Manager (<code>analytics_storage</code>).
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={analyticsDraft}
                  aria-label="Ativar ou desativar cookies de analytics e desempenho"
                  className={`cookie-switch${analyticsDraft ? ' is-on' : ''}`}
                  onClick={() => setAnalyticsDraft((value) => !value)}
                >
                  <span className="cookie-switch-thumb" />
                </button>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-info">
                  <div className="cookie-category-title">
                    <h3>Marketing e publicidade</h3>
                  </div>
                  <p>
                    Permitem medição de campanhas e personalização publicitária por tags configuradas
                    no Google Tag Manager (<code>ad_storage</code>, <code>ad_user_data</code> e{' '}
                    <code>ad_personalization</code>).
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={marketingDraft}
                  aria-label="Ativar ou desativar cookies de marketing e publicidade"
                  className={`cookie-switch${marketingDraft ? ' is-on' : ''}`}
                  onClick={() => setMarketingDraft((value) => !value)}
                >
                  <span className="cookie-switch-thumb" />
                </button>
              </div>
            </div>

            {formattedDate && (
              <p className="cookie-meta">
                Última escolha salva em {formattedDate} (versão {savedPrefs?.version}).
              </p>
            )}

            <div className="cookie-modal-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn-equal"
                onClick={() => persistAndApply({ analytics: false, marketing: false })}
              >
                Rejeitar todos
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-equal"
                onClick={() => persistAndApply({ analytics: true, marketing: true })}
              >
                Aceitar todos
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-save"
                onClick={() =>
                  persistAndApply({ analytics: analyticsDraft, marketing: marketingDraft })
                }
              >
                Salvar preferências
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
