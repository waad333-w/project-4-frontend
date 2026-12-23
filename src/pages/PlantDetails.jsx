import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getPlantDetails } from "../services/plantService";
import AddToGarden from "../components/AddToGarden";

function PlantDetails({ user }) {
  const { externalId } = useParams();

  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchPlant() {
      try {
        setLoading(true);
        setError("");
        setPlant(null);

        const data = await getPlantDetails(externalId);

        if (active) {
          setPlant(data);
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || "Unable to load plant details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchPlant();

    return () => {
      active = false;
    };
  }, [externalId]);

  if (loading) {
    return <main><p className="loading-message">Loading plant details...</p></main>;
  }

  if (error) {
    return (
      <main className="detail-page">
        <p className="error">{error}</p>
        <Link to="/plants">Back to Explore Plants</Link>
      </main>
    );
  }

  if (!plant) {
    return <main><p>Plant not found.</p></main>;
  }

  return (
    <main className="detail-page">
      <Link to="/plants">Back to Explore Plants</Link>

      <h1>{plant.commonName}</h1>
      <p className="scientific-name">{plant.scientificName}</p>

      {plant.image ? (
        <img src={plant.image} alt={plant.commonName} width="300" />
      ) : (
        <p>No image available</p>
      )}

      <h2>About This Plant</h2>
      <p>{plant.description || "No description available"}</p>
      <p>Category: {plant.category}</p>

      <h2>Plant Care</h2>
      <p>Watering: {plant.watering}</p>
      <p>Sunlight: {plant.sunlight}</p>
      <p>Soil: {plant.soil}</p>

      {user ? (
        <AddToGarden key={plant.externalId} externalId={plant.externalId} />
      ) : (
        <p className="care-notice">
          <Link to="/sign-in">Sign In</Link> to add this plant to your garden.
        </p>
      )}
    </main>
  );
}

export default PlantDetails;