import type { Metadata } from 'next';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';
import LegalPage, { LEGAL_LAST_UPDATED } from '@/components/LegalPage';
import { isPreviewBuild, legalEntity, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de Privacidade — Lugara Tech',
  description:
    'Como a Lugara Tech trata dados pessoais na landing page institucional lugaratech.com.br, em conformidade com a LGPD (Lei nº 13.709/2018).',
  alternates: { canonical: '/politica-de-privacidade/' },
  robots: isPreviewBuild ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: `${site.url}/politica-de-privacidade/`,
    title: 'Política de Privacidade — Lugara Tech',
    description: 'Informações sobre tratamento de dados pessoais, direitos dos titulares e canal LGPD.',
  },
};

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalPage
      eyebrow="PRIVACIDADE E LGPD"
      title="Política de Privacidade"
      lead="Esta Política explica como dados pessoais podem ser tratados durante o acesso à landing page institucional da Lugara Tech, em alinhamento com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD)."
    >
      <article className="legal-section">
        <h2>1. Escopo deste documento</h2>
        <p>
          Esta Política de Privacidade aplica-se exclusivamente à landing page institucional
          disponível em <strong>https://lugaratech.com.br</strong>.
        </p>
        <p>
          Ela <strong>não substitui</strong> as políticas de privacidade nem os termos de uso
          próprios de outros produtos ou plataformas operados pela Lugara, como o{' '}
          <a href={site.agenda}>Lugara Agenda</a> ou o <strong>Lugara Growth</strong>, que possuem
          fluxos de cadastro, regras e documentos específicos.
        </p>
      </article>

      <article className="legal-section">
        <h2>2. Identificação do controlador e canal de privacidade</h2>
        <p>
          O tratamento de dados descrito nesta página é realizado por{' '}
          <strong>{legalEntity.legalName}</strong>, que opera sob a marca institucional{' '}
          <strong>{legalEntity.brandName}</strong>:
        </p>
        <ul>
          <li>
            <strong>Razão Social:</strong> {legalEntity.legalName}
          </li>
          <li>
            <strong>CNPJ:</strong> {legalEntity.cnpj}
          </li>
          <li>
            <strong>Sede:</strong> {legalEntity.address}
          </li>
          <li>
            <strong>Canal para solicitações de privacidade (LGPD):</strong>{' '}
            <a href={`mailto:${legalEntity.privacyEmail}?subject=Privacidade%20e%20LGPD`}>
              {legalEntity.privacyEmail}
            </a>
          </li>
          <li>
            <strong>Canal de contato comercial institucional:</strong>{' '}
            <a href={`mailto:${site.email}?subject=Contato%20institucional`}>{site.email}</a>
          </li>
        </ul>
        <p>
          Quando houver obrigação legal de indicação formal de Encarregado pelo Tratamento de Dados
          Pessoais (DPO), sua identidade e contato específico serão divulgados nesta página,
          mantendo-se desde já o canal de comunicação com o titular em{' '}
          <a href={`mailto:${legalEntity.privacyEmail}?subject=Privacidade%20e%20LGPD`}>
            {legalEntity.privacyEmail}
          </a>
          .
        </p>
      </article>

      <article className="legal-section">
        <h2>3. Categorias de dados pessoais tratados</h2>
        <p>
          Esta landing page é 100% estática e <strong>não possui formulários com envio em servidor</strong>,
          área autenticada ou banco de dados de visitantes. Os tratamentos possíveis são:
        </p>
        <ul>
          <li>
            <strong>Dados técnicos de acesso e segurança:</strong> endereço IP, data e hora de
            acesso, páginas requisitadas, cabeçalhos HTTP e navegador (<em>user-agent</em>),
            processados pela infraestrutura de entrega e proteção de rede da Cloudflare para
            disponibilidade, mitigação de ataques e desempenho.
          </li>
          <li>
            <strong>Dados enviados voluntariamente por e-mail:</strong> ao clicar nos links de
            contato (<code>mailto:{site.email}</code>), você abre seu próprio cliente de e-mail e
            decide quais informações enviar (como nome, e-mail, empresa e descrição do projeto).
          </li>
          <li>
            <strong>Dados de medição (analytics) e marketing — somente com consentimento:</strong>{' '}
            identificadores online, eventos de navegação e dados de campanha podem ser coletados por
            meio do Google Tag Manager (<code>GTM-KFGZH5GX</code>) exclusivamente se você
            autorizar as categorias correspondentes no gerenciador de cookies.
          </li>
        </ul>
      </article>

      <article className="legal-section">
        <h2>4. Finalidades e bases legais (LGPD)</h2>
        <ul>
          <li>
            <strong>Entrega segura, estabilidade e prevenção a ataques (Cloudflare):</strong>{' '}
            legítimo interesse do controlador e cumprimento de obrigação legal/regulatória (art. 7º,
            incisos II e IX, da LGPD, e Lei nº 12.965/2014).
          </li>
          <li>
            <strong>Atendimento a mensagens enviadas por e-mail:</strong> procedimentos preliminares
            relacionados a contrato a pedido do titular ou legítimo interesse para resposta ao
            contato iniciado por você (art. 7º, incisos V e IX, da LGPD).
          </li>
          <li>
            <strong>Analytics, desempenho e marketing digital:</strong> consentimento livre,
            informado e inequívoco do titular (art. 7º, inciso I, da LGPD), coletado antes do
            carregamento de tags não essenciais.
          </li>
        </ul>
      </article>

      <article className="legal-section">
        <h2>5. Compartilhamento com terceiros e transferências internacionais</h2>
        <p>
          Para operar a landing page e, quando autorizado por você, medir audiência ou campanhas,
          podem atuar como operadores ou terceiros:
        </p>
        <ul>
          <li>
            <strong>Cloudflare, Inc.:</strong> hospedagem estática na borda (Workers Static Assets),
            rede de distribuição de conteúdo (CDN), SSL/TLS e proteção contra tráfego malicioso.
          </li>
          <li>
            <strong>Google LLC (Google Tag Manager — GTM-KFGZH5GX):</strong> gerenciamento das tags
            de analytics e marketing, carregado apenas após o seu consentimento prévio para as
            respectivas categorias.
          </li>
        </ul>
        <p>
          A infraestrutura global da Cloudflare e do Google pode realizar o processamento de dados
          em servidores localizados fora do Brasil. Essas transferências internacionais observam os
          mecanismos previstos no art. 33 da LGPD, incluindo cláusulas contratuais padrão e
          salvaguardas aplicáveis pelos fornecedores.
        </p>
      </article>

      <article className="legal-section">
        <h2>6. Cookies e tecnologias de rastreamento</h2>
        <p>
          Cookies e tecnologias não essenciais permanecem desativados por padrão. A simples
          navegação, rolagem da página ou ausência de interação com o banner não configura
          consentimento.
        </p>
        <p>
          Consulte todos os detalhes na <a href="/politica-de-cookies/">Política de Cookies</a> ou
          ajuste sua escolha a qualquer momento:
        </p>
        <div className="legal-actions">
          <CookiePreferencesButton className="legal-btn" label="Abrir preferências de cookies" />
        </div>
      </article>

      <article className="legal-section">
        <h2>7. Retenção e exclusão de dados</h2>
        <ul>
          <li>
            <strong>Preferência de consentimento:</strong> armazenada apenas localmente no seu
            navegador (<code>localStorage</code>) com versão e data da escolha, permanecendo até que
            você altere suas preferências ou limpe os dados do navegador.
          </li>
          <li>
            <strong>Logs técnicos de infraestrutura:</strong> mantidos pelo período operacional
            estritamente necessário à segurança e disponibilidade na infraestrutura Cloudflare.
          </li>
          <li>
            <strong>Mensagens de e-mail:</strong> conservadas pelo tempo estritamente necessário
            para responder à sua solicitação, conduzir eventual tratativa comercial, cumprir
            obrigações legais ou exercer regularmente direitos, sendo eliminadas ou anonimizadas
            quando deixarem de ser necessárias a essas finalidades.
          </li>
        </ul>
      </article>

      <article className="legal-section">
        <h2>8. Segurança da informação</h2>
        <p>
          Adotamos medidas técnicas compatíveis com a natureza estática desta página, incluindo
          transmissão criptografada via HTTPS/TLS, cabeçalhos HTTP de segurança (como{' '}
          <code>X-Frame-Options</code>, <code>X-Content-Type-Options</code> e{' '}
          <code>Referrer-Policy</code>) e ausência de banco de dados exposto nesta aplicação.
        </p>
      </article>

      <article className="legal-section">
        <h2>9. Direitos dos titulares e revogação do consentimento</h2>
        <p>Nos termos do art. 18 da LGPD, você pode solicitar, quando aplicável:</p>
        <ul>
          <li>Confirmação da existência de tratamento e acesso aos dados;</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>
            Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em
            desconformidade com a LGPD;
          </li>
          <li>Portabilidade dos dados e informação sobre entidades com as quais houve compartilhamento;</li>
          <li>
            Informação sobre a possibilidade de não fornecer consentimento e sobre as consequências
            da negativa (a recusa de cookies não essenciais não impede o acesso ao site);
          </li>
          <li>Revogação do consentimento a qualquer momento, sem afetar a licitude do tratamento anterior;</li>
          <li>Petição perante a Autoridade Nacional de Proteção de Dados (ANPD).</li>
        </ul>
        <p>
          Para exercer seus direitos, envie uma solicitação para{' '}
          <a href={`mailto:${legalEntity.privacyEmail}?subject=Solicita%C3%A7%C3%A3o%20LGPD`}>
            {legalEntity.privacyEmail}
          </a>
          . Poderá ser solicitada confirmação proporcional de identidade para proteção do titular.
          Para alterar ou revogar cookies, utilize o botão <strong>Preferências de cookies</strong>{' '}
          no rodapé do site.
        </p>
      </article>

      <article className="legal-section">
        <h2>10. Atualizações desta Política</h2>
        <p>
          Esta Política pode ser atualizada para refletir ajustes legais, regulatórios ou técnicos.
          A data da revisão vigente é <strong>{LEGAL_LAST_UPDATED}</strong>.
        </p>
      </article>
    </LegalPage>
  );
}
