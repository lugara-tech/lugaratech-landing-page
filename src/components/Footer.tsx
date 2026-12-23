import { ArrowUpRight, Terminal } from 'lucide-react';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="/#inicio">
              <img src="/logo.png" alt="Lugara Tech" width="206" height="43" />
            </a>
            <p>Tecnologia para o próximo passo.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <a href="/#solucoes">Soluções</a>
            <a href={site.agenda}>
              Lugara Agenda <ArrowUpRight size={13} />
            </a>
            <a href="/#contato">Contato</a>
          </nav>
        </div>
        <div className="footer-legal" aria-label="Links de privacidade e termos">
          <a href="/politica-de-privacidade/">Política de Privacidade</a>
          <a href="/politica-de-cookies/">Política de Cookies</a>
          <a href="/termos-de-uso/">Termos de Uso</a>
          <CookiePreferencesButton className="footer-cookie-btn" />
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Lugara Tech. Todos os direitos reservados.</span>
          <span>
            Ideias. Código. Evolução. <Terminal size={14} />
          </span>
          <a href="/#inicio">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
