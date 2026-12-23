const PRODUCTION_BRANCH = 'main';
const DEFAULT_SITE_URL = 'https://www.lugaratech.com.br';
const DEFAULT_GTM_ID = 'GTM-KFGZH5GX';

function normalizeUrl(raw?: string): string {
  const value = (raw || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
  return value || DEFAULT_SITE_URL;
}

const ciBranch = process.env.WORKERS_CI_BRANCH?.trim();
const isPreviewBranch = Boolean(ciBranch && ciBranch !== PRODUCTION_BRANCH);
const isIndexingDisabled = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'false';

export const isPreviewBuild = isPreviewBranch || isIndexingDisabled;

const siteUrl = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
const canonicalHost = new URL(siteUrl).hostname;
const apexHost = canonicalHost.replace(/^www\./, '');

export const site = {
  name: 'Lugara Tech',
  url: siteUrl,
  productionHosts: Array.from(new Set([canonicalHost, apexHost, `www.${apexHost}`])),
  gtmId: (process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID).trim(),
  email: 'contato@lugaratech.com.br',
  contact: 'mailto:contato@lugaratech.com.br?subject=Vamos%20conversar%20sobre%20meu%20projeto',
  agenda: 'https://agenda.lugaratech.com.br',
};
