import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getGardenPlant } from "../services/gardenService";

function EditGardenPlant() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    customName: "",
    wateringFrequency: "",
    notes: "",
    status: "Healthy",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        setError(
          err.response?.data?.message ||
            "Unable to load garden plant."
        );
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

  if (loading) {
    return <p>Loading garden plant...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>Edit Garden Plant</h1>

      <form>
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
          <label htmlFor="wateringFrequency">
            Watering Frequency:
          </label>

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

        <button type="button" disabled>
          Save Changes
        </button>

        <Link to={`/garden/${id}`}>Cancel</Link>
      </form>
    </main>
  );
}

export default EditGardenPlant;