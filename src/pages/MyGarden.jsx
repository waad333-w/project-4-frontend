import { useEffect, useState } from "react";
import { Link } from "react-router";
import GardenPlantCard from "../components/GardenPlantCard";
import { getGardenPlants } from "../services/gardenService";

function MyGarden() {
  const [gardenPlants, setGardenPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchGardenPlants() {
      try {
        const data = await getGardenPlants();
        setGardenPlants(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your garden."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchGardenPlants();
  }, []);

  if (loading) {
    return <main><p className="loading-message">Loading your garden...</p></main>;
  }

  if (error) {
    return <main><p className="error">{error}</p></main>;
  }

  return (
    <main className="garden-page">
      <h1>My Garden 🌱</h1>
      <p>Manage and take care of your plants.</p>

      {gardenPlants.length === 0 ? (
        <section className="empty-garden">
          <h2>Your garden is empty!</h2>
          <p>Start building your garden by exploring plants.</p>
          <Link to="/plants">Explore Plants</Link>
        </section>
      ) : (
        <section className="plant-grid">
          {gardenPlants.map((gardenPlant) => (
            <GardenPlantCard key={gardenPlant._id} gardenPlant={gardenPlant} />
          ))}
        </section>
      )}
    </main>
  );
}

export default MyGarden;