const PRODUCTION_BRANCH = 'main';
const DEFAULT_SITE_URL = 'https://lugaratech.com.br';
const DEFAULT_GTM_ID = 'GTM-KFGZH5GX';

function normalizeUrl(raw?: string): string {
  const value = (raw || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
  return value || DEFAULT_SITE_URL;
}

const ciBranch = process.env.WORKERS_CI_BRANCH?.trim();
const isPreviewBranch = Boolean(ciBranch && ciBranch !== PRODUCTION_BRANCH);
const isIndexingDisabled = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'false';
const isGtmDisabled = process.env.NEXT_PUBLIC_GTM_ENABLED === 'false';

export const isPreviewBuild = isPreviewBranch || isIndexingDisabled;

const siteUrl = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
const canonicalHost = new URL(siteUrl).hostname;
const apexHost = canonicalHost.replace(/^www\./, '');
const gtmId = (process.env.NEXT_PUBLIC_GTM_ID ?? DEFAULT_GTM_ID).trim();

export const legalEntity = {
  brandName: 'Lugara Tech',
  legalName: 'L.P TECNOLOGIA E CONSULTORIA DE TI LTDA',
  cnpj: '49.626.675/0001-30',
  address:
    'Rua Hermenegildo Martini, 11 - Sala 4D, Jardim das Rosas, Espírito Santo do Pinhal - SP, CEP 13990-000, Brasil',
  cityState: 'Espírito Santo do Pinhal/SP',
  privacyEmail: 'contato@lptecnologia.com.br',
  contactEmail: 'contato@lugaratech.com.br',
} as const;

export const site = {
  name: legalEntity.brandName,
  url: siteUrl,
  productionHosts: Array.from(new Set([canonicalHost, apexHost, `www.${apexHost}`])),
  gtmId,
  gtmEnabled: !isPreviewBuild && !isGtmDisabled && Boolean(gtmId),
  email: legalEntity.contactEmail,
  privacyEmail: legalEntity.privacyEmail,
  contact: 'mailto:contato@lugaratech.com.br?subject=Vamos%20conversar%20sobre%20meu%20projeto',
  agenda: 'https://agenda.lugaratech.com.br',
};
