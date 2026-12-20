import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getPlantDetails } from "../services/plantService";

function PlantDetails() {
  const { externalId } = useParams();
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    async function fetchPlant() {
      try {
        const data = await getPlantDetails(externalId);

        setPlant(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchPlant();
  }, [externalId]);

  if (!plant) {
    return <p>Loading plant details...</p>;
  }

  return (
    <main>
      <Link to="/plants">Back to Explore Plants</Link>

      <h1>{plant.commonName}</h1>

      <p>{plant.scientificName}</p>

      {plant.image ? (
        <img
          src={plant.image}
          alt={plant.commonName}
          width="300"
        />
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
    </main>
  );
}

export default PlantDetails;