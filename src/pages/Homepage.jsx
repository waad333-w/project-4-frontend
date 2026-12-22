import { Link } from "react-router";

function Homepage() {
  return (
    <main>
      <section>
        <h1>Welcome to Plantify</h1>
        <p>
          Discover plants, learn how to care for them,
          and grow your own personal garden.
        </p>
        <Link to="/plants">Explore Plants</Link>
        <Link to="/my-garden">My Garden</Link>
      </section>

      <section>
        <h2>Explore Plants</h2>
        <p>
          Discover different plant species and their
          watering, sunlight and soil requirements.
        </p>
      </section>

      <section>
        <h2>My Garden</h2>
        <p>
          Create your personal plant collection and
          manage your plants and their care.
        </p>
      </section>

      <section>
        <h2>Identify a Plant</h2>
        <p>
          Upload a plant photo to identify its species
          using AI and discover its care requirements.
        </p>
        
        <Link to="/identify">
         Identify a Plant
        </Link>
        
      </section>
    </main>
  );
}

export default Homepage;