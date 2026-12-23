import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import {
  getGardenPlant,
  deleteGardenPlant,
} from "../services/gardenService";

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
        setDeleteError("");
        setGardenPlant(null);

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

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to remove this plant from your garden?"
    );

    if (!confirmed) return;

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

  if (loading) {
    return (
      <main>
        <p className="loading-message">
          Loading garden plant...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="detail-page">
        <p className="error">{error}</p>

        <Link to="/my-garden">
          Back to My Garden
        </Link>
      </main>
    );
  }

  if (!gardenPlant) {
    return (
      <main className="detail-page">
        <p>Garden plant not found.</p>

        <Link to="/my-garden">
          Back to My Garden
        </Link>
      </main>
    );
  }

  const plant = gardenPlant.plant;

  return (
    <main className="detail-page">
      <Link to="/my-garden">
        Back to My Garden
      </Link>

      <h1>
        {gardenPlant.customName || plant?.commonName}
      </h1>

      <p>Plant: {plant?.commonName}</p>

      <p className="scientific-name">
        Scientific Name: {plant?.scientificName}
      </p>

      <img
        src={plant?.image || "/plant-placeholder.png"}
        alt={plant?.image ? plant.commonName : "Default plant illustration"}
        width="300"
      />

      <h2>My Plant Information</h2>

      <p>Status: {gardenPlant.status}</p>

      <p>
        Watering Frequency:{" "}
        {gardenPlant.wateringFrequency || "Not specified"}
      </p>

      <p>Notes: {gardenPlant.notes || "No notes"}</p>

      <Link
        className="secondary-button"
        to={`/garden/${gardenPlant._id}/edit`}
      >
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
        <p className="care-notice">
          Includes AI-generated care guidance.
          Adjust according to your plant's growing conditions.
        </p>
      )}

      {deleteError && (
        <p className="error">{deleteError}</p>
      )}

      <button
        className="delete-button"
        type="button"
        onClick={handleDelete}
        disabled={deleting}
      >
        {deleting ? "Deleting..." : "Delete Plant"}
      </button>
    </main>
  );
}

export default GardenPlantDetails;