# Lugaratech Landing Page

Landing institucional independente do WordPress, baseada na arquitetura de
`lugara-tech/lugara-agenda-lading-page`: Next.js 15, React 19, TypeScript,
Tailwind CSS 4 e exportação estática. Identidade institucional preservada:
vermelho `#E50F00`, preto e branco, com os arquivos oficiais da marca.

## Desenvolvimento

Requer Node.js 22 ou superior (`npm` com `package-lock.json`).

```sh
npm ci
npm run dev
# http://localhost:3002
npm run typecheck
npm test
npm run build
npm start
```

O build gera `out/` (`output: "export"`). A produção não precisa de servidor
Node.js em runtime, banco de dados, CMS ou WordPress. `npm start` serve o build
estático localmente na porta `3002`.

## Variáveis de ambiente (opcionais)

Nenhuma variável é obrigatória para o build padrão e **nenhum segredo** deve ser
colocado em variáveis `NEXT_PUBLIC_*`. Veja [`.env.example`](./.env.example):

- `NEXT_PUBLIC_SITE_URL`: URL canônica de produção (padrão: `https://lugaratech.com.br`; configurada também no Cloudflare Workers Builds).
- `NEXT_PUBLIC_GTM_ID`: ID do container Google Tag Manager (padrão: `GTM-KFGZH5GX`).
- `NEXT_PUBLIC_GTM_ENABLED`: defina como `false` para desativar completamente o carregamento do GTM mesmo em produção (ex.: enquanto a revisão de consent checks no container `GTM-KFGZH5GX` não for concluída).
- `NEXT_PUBLIC_ALLOW_INDEXING`: defina como `false` em builds manuais de homologação para forçar `noindex` e desativar o GTM.

No Cloudflare Workers Builds, a variável de sistema `WORKERS_CI_BRANCH` é
injetada automaticamente: qualquer branch diferente de `main` gera build de
preview com proteção automática contra indexação e envio de analytics.

## Conteúdo e arquitetura

- `src/app/page.tsx`: seções, serviços, demonstração ilustrativa do Agenda e FAQ.
- `src/app/layout.tsx`: metadados, Open Graph, canonical, diretivas `robots`, estado inicial negado do Google Consent Mode v2 Basic e montagem do gerenciador de cookies.
- `src/lib/consent.ts` e `src/components/CookieConsent.tsx`: banner LGPD, modal de preferências acessível por teclado, persistência local (`lugara_cookie_consent`), carregamento sob demanda do `GTM-KFGZH5GX` sem duplicação, revogação e limpeza de cookies não essenciais.
- `src/app/politica-de-privacidade/`, `src/app/politica-de-cookies/` e `src/app/termos-de-uso/`: páginas públicas de privacidade e uso da landing page institucional (com links no rodapé e no `sitemap.xml`).
- `src/app/robots.ts` e `src/app/sitemap.ts`: geração estática de `/robots.txt` e `/sitemap.xml`.
- `src/app/globals.css`: paleta, layout responsivo e movimento reduzido.
- `src/components/Header.tsx`: navegação e menu móvel.
- `src/components/HeroParticles.tsx`: partículas do banner com interação pelo mouse,
  órbitas em torno da logo e ondas ao tocar/clicar. O efeito limita o desenho a
  aproximadamente 60 fps no desktop e 30 fps no celular, reduz a quantidade de partículas no celular e pausa
  quando o banner sai da tela ou a aba fica oculta. Respeita movimento reduzido
  e oferece um botão para pausar as animações contínuas do banner.
- `src/lib/site.ts`: domínio canônico, hosts de produção, e-mail, GTM e destino do Lugara Agenda.
- `public/`: logotipo e símbolo oficiais, além de `_headers` e `_redirects` para Cloudflare Workers Static Assets.
- `wrangler.jsonc`: configuração do Cloudflare Workers com Static Assets (`./out`).

Os botões de contato abrem o aplicativo de e-mail do visitante em
`contato@lugaratech.com.br`. Não existe formulário com envio no servidor.
Não foram incluídos preços, métricas, clientes ou depoimentos não confirmados.

## Publicação no Cloudflare Workers (Static Assets)

Arquitetura recomendada (plano gratuito, sem invocações de Worker em runtime):
os arquivos estáticos gerados em `out/` são servidos diretamente na edge da
Cloudflare usando [`wrangler.jsonc`](./wrangler.jsonc), [`public/_headers`](./public/_headers)
e [`public/_redirects`](./public/_redirects).

### Configuração no Cloudflare Workers Builds (CI/CD via GitHub)

| Campo | Valor |
| :--- | :--- |
| Nome do projeto | `lugaratech-landing-page` |
| Framework | Next.js (Static Export) |
| Production Branch | `main` |
| Root Directory | `/` |
| Build Command | `npm run build` |
| Deploy Command (produção) | `npx wrangler deploy` |
| Non-production Command (preview) | `npx wrangler versions upload` |
| Build Output Directory | `./out` *(definido em `wrangler.jsonc`)* |
| Node.js Version | `22` (`NODE_VERSION=22`) |

### Validação e deploy manual via Wrangler

```sh
npm ci
npm run typecheck
npm test
npm run build
# Validar empacotamento, _headers e _redirects sem publicar:
npx wrangler deploy --dry-run
# Pré-visualizar localmente no runtime do Workers Static Assets:
npx wrangler dev
```

### Domínio customizado, SEO e Analytics

- **SEO em produção**: `robots.txt` libera `Allow: /` e aponta para `sitemap.xml`; `<meta name="robots">` e `googlebot` liberam `index, follow`.
- **Privacidade, LGPD e Consent Mode v2 Basic**:
  - Estado inicial negado (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` = `denied`).
  - `gtm.js` e o iframe `noscript` não são carregados antes do consentimento explícito em Analytics ou Marketing (e continuam bloqueados em `localhost`, `*.workers.dev` e builds de preview).
  - O link **Preferências de cookies** no rodapé permite alterar ou revogar a escolha a qualquer momento.
- **Proteção de preview/homologação**:
  - Builds de branches diferentes de `main` geram `robots.txt` com `Disallow: /`, `<meta name="robots" content="noindex, nofollow">`, `sitemap.xml` vazio e removem o GTM.
  - `public/_headers` aplica `X-Robots-Tag: noindex, nofollow` em URLs `*.workers.dev`.
  - Mesmo em produção, o bootstrap do GTM (`GTM-KFGZH5GX`) verifica `window.location.hostname` contra a allowlist (`lugaratech.com.br` e `www.lugaratech.com.br`), impedindo disparos em `localhost` ou URLs de preview.
- **Domínio canônico (`lugaratech.com.br` sem `www`)**: configure `lugaratech.com.br` como Custom Domain no Worker, defina `NEXT_PUBLIC_SITE_URL=https://lugaratech.com.br` nas build variables e crie uma **Redirect Rule (301)** no Cloudflare redirecionando `www.lugaratech.com.br` → `https://lugaratech.com.br`.
- O domínio do Lugara Agenda (`https://agenda.lugaratech.com.br`) permanece independente.

## Rollback temporário (Docker / Dokploy)

Os arquivos [`Dockerfile`](./Dockerfile), [`nginx.conf`](./nginx.conf) e
[`.dockerignore`](./.dockerignore) são mantidos temporariamente como opção de
rollback imediato na VPS/Dokploy (porta interna **80**) até a validação final da
migração no Cloudflare.

```sh
docker build -t lugaratech-landing-page .
docker run --rm -p 8080:80 lugaratech-landing-page
```

## Dependências

O override de PostCSS mantém a versão corrigida na árvore do Next.js 15.
O lockfile (`package-lock.json`) é versionado para builds reproduzíveis.
Verificar `npm audit` ao atualizar.
