import { Link } from "react-router";
function PlantCard({ plant }) {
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

      <p>Category: {plant.category}</p>

      <p>Watering: {plant.watering}</p>

      <p>Sunlight: {plant.sunlight}</p>
      
      <Link to={`/plants/${plant.externalId}`}>
      View Details
      </Link>
    </article>
  );
}

export default PlantCard;