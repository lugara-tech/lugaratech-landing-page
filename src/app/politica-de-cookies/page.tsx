import type { Metadata } from 'next';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';
import LegalPage, { LEGAL_LAST_UPDATED } from '@/components/LegalPage';
import { isPreviewBuild, legalEntity, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de Cookies — Lugara Tech',
  description:
    'Como funcionam os cookies, o armazenamento local e o consentimento na landing page institucional lugaratech.com.br.',
  alternates: { canonical: '/politica-de-cookies/' },
  robots: isPreviewBuild ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: `${site.url}/politica-de-cookies/`,
    title: 'Política de Cookies — Lugara Tech',
    description: 'Categorias de cookies, controle de consentimento e revogação a qualquer momento.',
  },
};

export default function PoliticaDeCookiesPage() {
  return (
    <LegalPage
      eyebrow="TRANSPARÊNCIA E CONTROLE"
      title="Política de Cookies"
      lead="Entenda quais tecnologias de armazenamento local e cookies podem ser utilizadas na landing page institucional da Lugara Tech e como gerenciar ou revogar suas preferências."
    >
      <article className="legal-section">
        <h2>1. Escopo</h2>
        <p>
          Esta Política de Cookies aplica-se exclusivamente à landing page institucional{' '}
          <strong>https://lugaratech.com.br</strong>. Outros produtos da Lugara, como o{' '}
          <a href={site.agenda}>Lugara Agenda</a> e o <strong>Lugara Growth</strong>, mantêm suas
          próprias políticas e mecanismos de cookies.
        </p>
      </article>

      <article className="legal-section">
        <h2>2. O que são cookies e armazenamento local</h2>
        <p>
          Cookies são pequenos arquivos de texto armazenados no navegador durante a visita a um
          site. O armazenamento local (<code>localStorage</code>) permite guardar configurações
          simples diretamente no navegador sem transmiti-las automaticamente ao servidor a cada
          requisição.
        </p>
      </article>

      <article className="legal-section">
        <h2>3. Como funciona o seu consentimento</h2>
        <ul>
          <li>
            <strong>Desativação por padrão:</strong> categorias não essenciais (Analytics e
            Marketing) iniciam desativadas.
          </li>
          <li>
            <strong>Bloqueio prévio real (Google Consent Mode v2 Basic):</strong> o Google Tag
            Manager (<code>GTM-KFGZH5GX</code>) não é carregado antes do seu consentimento explícito
            para pelo menos uma categoria não essencial.
          </li>
          <li>
            <strong>Sem consentimento implícito:</strong> continuar navegando, rolar a página ou
            fechar o modal sem aceitar não ativa cookies não essenciais.
          </li>
          <li>
            <strong>Acesso garantido:</strong> rejeitar todos os cookies não essenciais não impede
            nem limita o acesso ao conteúdo desta landing page.
          </li>
        </ul>
      </article>

      <article className="legal-section">
        <h2>4. Categorias utilizadas</h2>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Padrão</th>
                <th>Finalidade e tecnologias</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Estritamente necessários</strong>
                </td>
                <td>Sempre ativos</td>
                <td>
                  Registro local da sua escolha de consentimento (chave{' '}
                  <code>lugara_cookie_consent</code> no <code>localStorage</code>, contendo apenas
                  versão, data e status booleano de cada categoria, sem dados pessoais) e mecanismos
                  técnicos essenciais de segurança/entrega da Cloudflare, quando aplicáveis.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Analytics e desempenho</strong>
                </td>
                <td>Desativado</td>
                <td>
                  Medição agregada de audiências, páginas visitadas e desempenho do site via tags
                  configuradas no Google Tag Manager (<code>GTM-KFGZH5GX</code>), vinculada ao
                  sinal <code>analytics_storage</code> do Google Consent Mode v2.
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Marketing e publicidade</strong>
                </td>
                <td>Desativado</td>
                <td>
                  Medição de campanhas e personalização de anúncios via tags configuradas no Google
                  Tag Manager (<code>GTM-KFGZH5GX</code>), vinculada aos sinais{' '}
                  <code>ad_storage</code>, <code>ad_user_data</code> e{' '}
                  <code>ad_personalization</code> do Google Consent Mode v2.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="legal-notice">
          <strong>Nota sobre tags de terceiros no GTM:</strong> as tags específicas publicadas no
          container <code>GTM-KFGZH5GX</code> dependem da configuração ativa no painel do Google
          Tag Manager. Caso novas ferramentas sejam adicionadas pela equipe, esta política deve ser
          revisada para refletir os respectivos cookies e fornecedores.
        </div>
      </article>

      <article className="legal-section">
        <h2>5. Como alterar ou revogar o consentimento</h2>
        <p>
          Você pode alterar ou revogar sua escolha a qualquer momento clicando no botão abaixo ou no
          link <strong>Preferências de cookies</strong> presente no rodapé de todas as páginas:
        </p>
        <div className="legal-actions">
          <CookiePreferencesButton className="legal-btn" label="Alterar preferências de cookies" />
        </div>
        <p>
          Ao revogar uma categoria anteriormente aceita, atualizamos imediatamente o estado de
          consentimento para negado, removemos os cookies não essenciais conhecidos sob controle do
          domínio do site e recarregamos a página quando scripts externos já tiverem sido carregados
          na sessão atual, interrompendo disparos posteriores.
        </p>
        <p>
          Cookies gravados diretamente sob domínios de terceiros não podem ser excluídos pelo
          código desta página por restrições de segurança dos navegadores; caso deseje removê-los,
          utilize as configurações de privacidade e limpeza de cookies do seu próprio navegador.
        </p>
      </article>

      <article className="legal-section">
        <h2>6. Contato e atualização</h2>
        <p>
          Dúvidas ou solicitações sobre cookies e privacidade podem ser enviadas para{' '}
          <a href={`mailto:${legalEntity.privacyEmail}?subject=Pol%C3%ADtica%20de%20Cookies`}>
            {legalEntity.privacyEmail}
          </a>
          . Consulte também a <a href="/politica-de-privacidade/">Política de Privacidade</a>.
        </p>
        <p>
          Controladora: <strong>{legalEntity.legalName}</strong> (CNPJ {legalEntity.cnpj}). Última
          atualização: <strong>{LEGAL_LAST_UPDATED}</strong>.
        </p>
      </article>
    </LegalPage>
  );
}
