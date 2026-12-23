import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const LEGAL_LAST_UPDATED = '22 de dezembro de 2026';

interface LegalPageProps {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}

export default function LegalPage({ eyebrow, title, lead, children }: LegalPageProps) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <section className="legal-hero">
          <div className="container">
            <a className="legal-back" href="/">
              <ArrowLeft size={14} aria-hidden="true" />
              Voltar para a página inicial
            </a>
            <div className="eyebrow">
              <span className="status-dot" />
              {eyebrow}
            </div>
            <h1>{title}</h1>
            <p className="legal-hero-lead">{lead}</p>
            <div className="legal-hero-meta">
              <span>Última atualização: {LEGAL_LAST_UPDATED}</span>
              <span>Escopo: landing page institucional (lugaratech.com.br)</span>
            </div>
          </div>
        </section>
        <section className="legal-body">
          <div className="container">
            <div className="legal-content">{children}</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
