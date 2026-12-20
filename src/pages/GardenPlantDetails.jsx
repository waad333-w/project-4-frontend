import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getGardenPlant , deleteGardenPlant} from "../services/gardenService";

function GardenPlantDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [gardenPlant, setGardenPlant] = useState(null);

  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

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

  async function handleDelete() {

    const confirmed=window.confirm(
        "Are you sure you want to remove this plant from your garden?"
    );

    if(!confirmed) return;
    
  try {
    setDeleting(true);
    setDeleteError("");

    await deleteGardenPlant(id);

    navigate("/my-garden");
  } catch (err) {
    setDeleteError(
      err.response?.data?.message ||
        "Unable to delete garden plant."
    );
  } finally {
    setDeleting(false);
  }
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


      {deleteError && <p>{deleteError}</p>}

    <button type="button" onClick={handleDelete} disabled={deleting}>
     {deleting ? "Deleting..." : "Delete Plant"}
    </button>



    </main>
  );
}

export default GardenPlantDetails;