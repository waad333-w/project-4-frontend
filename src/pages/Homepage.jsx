import { Link } from "react-router";

function Homepage() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">Your everyday plant companion</p>
          <h1>Grow a little<span> greener.</span></h1>
          <p className="hero-description">
            Discover new plants, identify your favorites using AI,
            and learn how to grow and care for your own personal garden.
          </p>

          <div className="hero-actions">
            <Link to="/plants" className="primary-button">
              Explore Plants
            </Link>
            <Link to="/identify" className="secondary-button">
              Identify a Plant
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/home-plants.jpg"
            alt="Indoor plants in a peaceful home"
          />
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <h2>Everything your plants need</h2>
          <p>
            From discovering your first plant to caring for
            your growing collection.
          </p>
        </div>

        <div className="features-grid">
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">🌿</span>
            <h3>Explore Plants</h3>
            <p>
              Discover different plant species and learn about their
              sunlight, watering and soil requirements.
            </p>
            <Link to="/plants">Explore the collection →</Link>
          </article>

          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">📷</span>
            <h3>AI Plant Identification</h3>
            <p>
              Upload a plant photo to discover its possible species
              and receive helpful care information.
            </p>
            <Link to="/identify">Identify a plant →</Link>
          </article>

          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">🪴</span>
            <h3>Your Personal Garden</h3>
            <p>
              Save your favorite plants, personalize their information
              and manage your own collection.
            </p>
            <Link to="/my-garden">Visit my garden →</Link>
          </article>
        </div>
      </section>

      <section className="home-cta">
        <h2>Every garden starts with one plant.</h2>
        <p>
          Start your plant journey and grow your personal
          collection with Plantify.
        </p>
        <Link to="/my-garden" className="primary-button">
          Grow Your Garden
        </Link>
      </section>

      <footer className="footer">
        <div className="footer-left">
          <Link to="/" className="footer-brand">
            plantify<span>.</span>
          </Link>
          <p>Discover. Identify. Grow.</p>
        </div>

        <div className="footer-links">
          <Link to="/plants">Explore Plants</Link>
          <Link to="/identify">Identify Plant</Link>
          <Link to="/my-garden">My Garden</Link>
        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Plantify.
          Created by Waad &amp; Nawraa.
        </p>
      </footer>
    </main>
  );
}

export default Homepage;
