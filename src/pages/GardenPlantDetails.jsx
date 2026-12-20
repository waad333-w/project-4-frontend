import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getGardenPlant } from "../services/gardenService";

function GardenPlantDetails() {
  const { id } = useParams();

  const [gardenPlant, setGardenPlant] = useState(null);

  useEffect(() => {
    async function fetchGardenPlant() {
      try {
        const data = await getGardenPlant(id);

        setGardenPlant(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchGardenPlant();
  }, [id]);

  if (!gardenPlant) {
    return <p>Loading garden plant...</p>;
  }

  const plant = gardenPlant.plant;

  return (
    <main>
      <Link to="/my-garden">Back to My Garden</Link>

      <h1>
        {gardenPlant.customName || plant?.commonName}
      </h1>

      <p>Plant: {plant?.commonName}</p>

      <p>Scientific Name: {plant?.scientificName}</p>

      {plant?.image ? (
        <img
          src={plant.image}
          alt={plant.commonName}
          width="300"
        />
      ) : (
        <p>No image available</p>
      )}

      <h2>My Plant Information</h2>

      <p>Status: {gardenPlant.status}</p>

      <p>
        Watering Frequency:{" "}
        {gardenPlant.wateringFrequency || "Not specified"}
      </p>

      <p>Notes: {gardenPlant.notes || "No notes"}</p>

      <Link to={`/garden/${gardenPlant._id}/edit`}>
      Edit Plant
      </Link>

      <h2>General Plant Care</h2>

      <p>Watering: {plant?.watering}</p>

      <p>Sunlight: {plant?.sunlight}</p>

      <p>Soil: {plant?.soil}</p>
    </main>
  );
}

export default GardenPlantDetails;