import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getGardenPlant , deleteGardenPlant} from "../services/gardenService";

function GardenPlantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [gardenPlant, setGardenPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

useEffect(() => {
  let active = true;

  async function fetchGardenPlant() {
    try {
      setLoading(true);
      setError("");

      const data = await getGardenPlant(id);

      if (active) {
        setGardenPlant(data);
      }
    } catch (err) {
      if (active) {
        setError(
          err.response?.data?.message ||
            "Unable to load garden plant."
        );
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  }

  fetchGardenPlant();

  return () => {
    active = false;
  };
}, [id]);


if (loading) {
  return <p>Loading garden plant...</p>;
}

if (error) {
  return (
    <main>
      <p>{error}</p>
      <Link to="/my-garden">Back to My Garden</Link>
    </main>
  );
}

if (!gardenPlant) {
  return (
    <main>
      <p>Garden plant not found.</p>
      <Link to="/my-garden">Back to My Garden</Link>
    </main>
  );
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

      <h2>About This Plant</h2>

      <p>
      {plant?.description || "No description available"}
     </p>

      <p>
      Category: {plant?.category || "Unknown"}
       </p>

       <h2>General Plant Care</h2>

      <p>
      Watering: {plant?.watering || "Not available"}
    </p>

    <p>
     Sunlight: {plant?.sunlight || "Not available"}
    </p>

    <p>
      Soil: {plant?.soil || "Not available"}
    </p>

   {plant?.careSource === "Gemini" && (
    <p>
    Includes AI-generated care guidance.
    Adjust according to your plant's growing
    conditions.
    </p>
)}


      {deleteError && <p>{deleteError}</p>}

    <button type="button" onClick={handleDelete} disabled={deleting}>
     {deleting ? "Deleting..." : "Delete Plant"}
    </button>



    </main>
  );
}

export default GardenPlantDetails;