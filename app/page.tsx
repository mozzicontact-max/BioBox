export default function Home() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <span className="logo">
            Bio<span className="accent">Box</span>
          </span>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <h1 className="hero-title">
              Génère des bios <span className="accent">Instagram</span> qui
              donnent envie de suivre
            </h1>
            <p className="hero-subtitle">
              Achète des crédits, puis génère tes bios en un clic : chaque
              bio générée coûte 1 crédit.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn btn-primary">
                Acheter des crédits
              </button>
            </div>
            <a href="#comment-ca-marche" className="secondary-link">
              Voir comment ça marche ↓
            </a>
          </div>
        </section>

        <section id="comment-ca-marche" className="how-it-works">
          <div className="container">
            <h2 className="section-title">Comment ça marche</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-icon">💳</div>
                <h3 className="card-title">1. Achète des crédits</h3>
                <p className="card-text">
                  Choisis un pack de crédits selon tes besoins.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">✨</div>
                <h3 className="card-title">2. Génère ta bio</h3>
                <p className="card-text">
                  Décris ton profil, on génère une bio pour toi.
                </p>
              </div>
              <div className="card">
                <div className="card-icon">📋</div>
                <h3 className="card-title">3. Copie-colle sur Instagram</h3>
                <p className="card-text">
                  Colle ta nouvelle bio directement sur ton profil.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="generate">
          <div className="container">
            <div className="generate-box">
              <p className="credits-counter">Crédits restants : 0</p>
              <button
                type="button"
                className="btn btn-primary btn-disabled"
                disabled
              >
                Générer une bio
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
