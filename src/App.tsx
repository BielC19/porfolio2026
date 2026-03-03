import './App.css';
import ProjectGallery from './components/ProjectGallery';
import AutomationDashboard from './components/AutomationDashboard';
import QuoteGenerator from './components/QuoteGenerator';

export default function App() {
  return (
    <div className="app">

      <header className="navbar">
        <div className="navbar__inner">
          <span className="navbar__brand">
            Biel Costa <span>·</span> Dev &amp; Automació
          </span>
          <nav>
            <ul className="navbar__links">
              <li><a href="#projectes">Projectes</a></li>
              <li><a href="#sistema">Sistema n8n</a></li>
              <li><a href="#pressupost">Pressupost</a></li>
              <li>
                <a href="mailto:contact@example.com" className="btn-primary navbar__cta">
                  Contacte
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main">

        <section className="hero">
          <span className="section-eyebrow">Portafoli professional · 2026</span>
          <h1 className="hero__title">
            Desenvolupament web<br />
            <span>&amp; automatització n8n</span>
          </h1>
          <p className="hero__subtitle">
            Construïm productes digitals fiables i workflows que treballen per tu les 24 h del dia.
          </p>
          <div className="hero__actions">
            <a href="#projectes" className="btn-primary">Veure projectes</a>
            <a href="#sistema" className="btn-ghost">Sistema en viu</a>
          </div>
        </section>

        <section id="sistema">
          <AutomationDashboard />
        </section>

        <section id="projectes">
          <ProjectGallery />
        </section>

        <section id="pressupost">
          <QuoteGenerator />
        </section>

      </main>

      <footer className="footer">
        <div className="footer__inner">
          <span>© {new Date().getFullYear()} Gabriel Costa. Tots els drets reservats.</span>
          <span>Fet amb React · TypeScript · CSS · n8n</span>
        </div>
      </footer>

    </div>
  );
}
