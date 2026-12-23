import { useState } from "react";
import { useNavigate } from "react-router";
import { addGardenPlant } from "../services/gardenService";

function AddToGarden({ externalId }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customName: "",
    wateringFrequency: "",
    notes: "",
    status: "Healthy",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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
      setError("");

      await addGardenPlant({
        externalId,
        ...formData,
      });

      navigate("/my-garden");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to add plant to garden"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="add-garden">
      <h2>Add to My Garden</h2>

      <p>Personalize your plant below. All fields are optional.</p>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="customName">Custom Name:</label>

          <input
            type="text"
            id="customName"
            name="customName"
            value={formData.customName}
            onChange={handleChange}
            placeholder="Give your plant a name"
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
            placeholder="Your preferred watering schedule"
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
          {submitting ? "Adding..." : "Add to My Garden"}
        </button>
      </form>
    </section>
  );
}

export default AddToGarden;