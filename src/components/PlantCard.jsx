import { Link } from "react-router";

function PlantCard({ plant }) {
  const hasCategory =
    plant.category && plant.category !== "Unknown";

  const hasWatering =
    plant.watering && plant.watering !== "Not available";

  const hasSunlight =
    plant.sunlight && plant.sunlight !== "Not available";

  return (
    <article>
      {plant.image ? (
        <img
          src={plant.image}
          alt={plant.commonName}
          width="200"
        />
      ) : (
        <p>No image available</p>
      )}

      <h2>{plant.commonName}</h2>

      <p>{plant.scientificName}</p>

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