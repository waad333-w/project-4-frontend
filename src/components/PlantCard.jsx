import { Link } from "react-router";

function PlantCard({ plant }) {
  const hasCategory =
    plant.category && plant.category !== "Unknown";

  const hasWatering =
    plant.watering && plant.watering !== "Not available";

  const hasSunlight =
    plant.sunlight && plant.sunlight !== "Not available";

  return (
    <article className="plant-card">
      <img
        src={plant.image || "/plant-placeholder.png"}
        alt={plant.image ? plant.commonName : "Default plant image"}
        width="200"
      />

      <h2>{plant.commonName}</h2>

      <p className="scientific-name">
        {plant.scientificName}
      </p>

      {hasCategory && (
        <p>Category: {plant.category}</p>
      )}

      {hasWatering && (
        <p>Watering: {plant.watering}</p>
      )}

      {hasSunlight && (
        <p>Sunlight: {plant.sunlight}</p>
      )}

      {!hasCategory && !hasWatering && !hasSunlight && (
        <p>Discover this plant and its care requirements.</p>
      )}

      <Link to={`/plants/${plant.externalId}`}>
        View Details
      </Link>
    </article>
  );
}

export default PlantCard;