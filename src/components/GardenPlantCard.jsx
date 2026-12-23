import { Link } from "react-router";

function GardenPlantCard({ gardenPlant }) {
  const plant = gardenPlant.plant;

  return (
    <article className="garden-card">
      <img
        src={plant?.image || "/plant-placeholder.png"}
        alt={plant?.image ? plant.commonName : "Default plant illustration"}
        width="200"
      />

      <h2>
        {gardenPlant.customName || plant?.commonName}
      </h2>

      {gardenPlant.customName &&
        gardenPlant.customName !== plant?.commonName && (
          <p>Plant: {plant?.commonName}</p>
        )}

      <p className="scientific-name">
        {plant?.scientificName}
      </p>

      <p className="plant-status">
        Status: {gardenPlant.status}
      </p>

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