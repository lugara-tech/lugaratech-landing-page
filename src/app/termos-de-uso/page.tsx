import type { Metadata } from 'next';
import LegalPage, { LEGAL_LAST_UPDATED } from '@/components/LegalPage';
import { isPreviewBuild, legalEntity, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Termos de Uso — Lugara Tech',
  description:
    'Condições de acesso e utilização da landing page institucional da Lugara Tech em lugaratech.com.br.',
  alternates: { canonical: '/termos-de-uso/' },
  robots: isPreviewBuild ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: site.name,
    url: `${site.url}/termos-de-uso/`,
    title: 'Termos de Uso — Lugara Tech',
    description: 'Regras de uso, propriedade intelectual e escopo da landing page institucional.',
  },
};

export default function TermosDeUsoPage() {
  return (
    <LegalPage
      eyebrow="CONDIÇÕES DE USO"
      title="Termos de Uso"
      lead="Estes Termos regem o acesso e a utilização da landing page institucional da Lugara Tech."
    >
      <article className="legal-section">
        <h2>1. Escopo e aceitação</h2>
        <p>
          Estes Termos de Uso aplicam-se exclusivamente ao site institucional disponível em{' '}
          <strong>https://lugaratech.com.br</strong>. Ao acessar a página, você declara ciência das
          condições aqui descritas.
        </p>
        <p>
          Estes Termos <strong>não substituem</strong> os termos de uso, contratos comerciais ou
          políticas específicas de outros produtos ou plataformas da Lugara, incluindo o{' '}
          <a href={site.agenda}>Lugara Agenda</a> e o <strong>Lugara Growth</strong>.
        </p>
      </article>

      <article className="legal-section">
        <h2>2. Natureza informativa do conteúdo</h2>
        <p>
          O conteúdo publicado nesta landing page tem finalidade exclusivamente institucional e
          informativa sobre os serviços e produtos da Lugara Tech. As descrições e exemplos
          ilustrativos exibidos não constituem proposta comercial vinculante, promessa de resultado
          ou contratação automática de serviços.
        </p>
        <p>
          Qualquer contratação de desenvolvimento, consultoria, sustentação ou assinatura de produto
          depende de escopo, proposta e instrumento contratual próprio firmado entre as partes.
        </p>
      </article>

      <article className="legal-section">
        <h2>3. Propriedade intelectual</h2>
        <p>
          A marca <strong>Lugara Tech</strong>, logotipos, símbolos, textos, identidade visual,
          ilustrações e código-fonte desta landing page são protegidos pela legislação de
          propriedade intelectual aplicável. É vedada a reprodução, modificação ou exploração
          comercial não autorizada, ressalvadas as hipóteses legalmente permitidas.
        </p>
      </article>

      <article className="legal-section">
        <h2>4. Uso adequado do site</h2>
        <p>Ao utilizar esta página, você concorda em não:</p>
        <ul>
          <li>Utilizar o site para fins ilícitos ou em violação à legislação brasileira;</li>
          <li>
            Tentar comprometer a segurança, disponibilidade ou integridade da infraestrutura de
            hospedagem;
          </li>
          <li>
            Realizar automação abusiva ou coleta indevida que prejudique a operação normal do site.
          </li>
        </ul>
      </article>

      <article className="legal-section">
        <h2>5. Links externos e outros produtos</h2>
        <p>
          Esta landing page pode conter links para outros domínios da Lugara (como{' '}
          <a href={site.agenda}>agenda.lugaratech.com.br</a>) ou para serviços de terceiros. Cada
          destino possui termos de uso e políticas de privacidade próprios, pelos quais não nos
          responsabilizamos quando operados por terceiros independentes.
        </p>
      </article>

      <article className="legal-section">
        <h2>6. Disponibilidade e responsabilidade</h2>
        <p>
          Embora busquemos manter o site continuamente disponível e atualizado, o acesso pode sofrer
          interrupções temporárias por manutenção técnica, atualizações ou falhas externas de rede.
          Nos limites da lei, a Lugara Tech não se responsabiliza por danos indiretos decorrentes da
          indisponibilidade temporária desta página informativa.
        </p>
      </article>

      <article className="legal-section">
        <h2>7. Privacidade e proteção de dados</h2>
        <p>
          O tratamento de dados pessoais e o uso de cookies nesta landing page são detalhados na{' '}
          <a href="/politica-de-privacidade/">Política de Privacidade</a> e na{' '}
          <a href="/politica-de-cookies/">Política de Cookies</a>.
        </p>
      </article>

      <article className="legal-section">
        <h2>8. Alterações, legislação aplicável e foro</h2>
        <p>
          Estes Termos podem ser atualizados a qualquer momento, passando a vigorar a partir da
          publicação da versão revisada nesta página.
        </p>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Nas relações
          empresariais em que a eleição seja legalmente válida, fica eleito o foro da Comarca de{' '}
          <strong>{legalEntity.cityState}</strong>, preservados os foros assegurados ao consumidor e
          demais competências legais.
        </p>
        <p>
          <strong>Identificação da empresa:</strong> {legalEntity.legalName}, inscrita no CNPJ nº{' '}
          {legalEntity.cnpj}, com sede em {legalEntity.address}. Contato jurídico e privacidade:{' '}
          <a href={`mailto:${legalEntity.privacyEmail}?subject=Termos%20de%20Uso`}>
            {legalEntity.privacyEmail}
          </a>{' '}
          | Contato comercial:{' '}
          <a href={`mailto:${site.email}?subject=Contato%20institucional`}>{site.email}</a>.
        </p>
        <p>
          Última atualização: <strong>{LEGAL_LAST_UPDATED}</strong>.
        </p>
      </article>
    </LegalPage>
  );
}
