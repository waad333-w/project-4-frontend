import { Link } from "react-router";

function GardenPlantCard({ gardenPlant }) {
  const plant = gardenPlant.plant;

  return (
    <article>
      {plant?.image ? (
        <img
          src={plant.image}
          alt={plant.commonName}
          width="200"
        />
      ) : (
        <p>No image available</p>
      )}

      <h2>
        {gardenPlant.customName || plant?.commonName}
      </h2>

      {gardenPlant.customName &&
        gardenPlant.customName !== plant?.commonName && (
          <p>Plant: {plant?.commonName}</p>
        )}

      <p>{plant?.scientificName}</p>

      <p>Status: {gardenPlant.status}</p>

      <p>
        Watering Frequency:{" "}
        {gardenPlant.wateringFrequency || "Not specified"}
      </p>

      <Link to={`/garden/${gardenPlant._id}`}>
        View Details
      </Link>
    </article>
  );
}

export default GardenPlantCard;