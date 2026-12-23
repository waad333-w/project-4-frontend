import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { getGardenPlant, updateGardenPlant } from "../services/gardenService";

function EditGardenPlant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customName: "",
    wateringFrequency: "",
    notes: "",
    status: "Healthy",
  });

  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    async function fetchGardenPlant() {
      try {
        const data = await getGardenPlant(id);

        setFormData({
          customName: data.customName || "",
          wateringFrequency: data.wateringFrequency || "",
          notes: data.notes || "",
          status: data.status || "Healthy",
        });
      } catch (err) {
        setLoadError(err.response?.data?.message || "Unable to load garden plant.");
      } finally {
        setLoading(false);
      }
    }

    fetchGardenPlant();
  }, [id]);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSubmitting(true);
      setSubmitError("");

      await updateGardenPlant(id, formData);
      navigate(`/garden/${id}`);
    } catch (err) {
      setSubmitError(err.response?.data?.message || "Unable to update garden plant.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <main><p className="loading-message">Loading garden plant...</p></main>;
  }

  if (loadError) {
    return (
      <main className="edit-page">
        <p className="error">{loadError}</p>
        <Link to="/my-garden">Back to My Garden</Link>
      </main>
    );
  }

  return (
    <main className="edit-page">
      <h1>Edit Garden Plant</h1>

      {submitError && <p className="error">{submitError}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="customName">Custom Name:</label>
          <input
            type="text"
            id="customName"
            name="customName"
            value={formData.customName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="wateringFrequency">Watering Frequency:</label>
          <input
            type="text"
            id="wateringFrequency"
            name="wateringFrequency"
            value={formData.wateringFrequency}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Healthy">Healthy</option>
            <option value="Growing">Growing</option>
            <option value="Needs Care">Needs Care</option>
            <option value="Wilted">Wilted</option>
          </select>
        </div>

        <div>
          <label htmlFor="notes">Notes:</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </button>

        <Link to={`/garden/${id}`}>Cancel</Link>
      </form>
    </main>
  );
}

export default EditGardenPlant;