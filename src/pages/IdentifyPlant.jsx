import { useState } from "react";
import { Link } from "react-router";
import { identifyPlant } from "../services/identifyService";
import AddToGarden from "../components/AddToGarden";

function IdentifyPlant() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleImageChange(event) {
    const file = event.target.files[0];

    setError("");
    setResult(null);
    setImage(null);
    setPreview("");

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG or PNG image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setImage(file);

    // Create image preview
    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!image) {
      setError("Please upload a plant image.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const data = await identifyPlant(image);

      setResult(data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.err ||
        "Unable to identify plant."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Identify a Plant</h1>

      <p>
        Upload a photo of a plant and let AI
        identify its species and care requirements.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="image">
            Upload Plant Photo:
          </label>

          <input
            type="file"
            id="image"
            name="image"
            accept="image/jpeg,image/png"
            onChange={handleImageChange}
            disabled={loading}
            required
          />
        </div>

        <p>JPG or PNG — Maximum 5 MB</p>

        {preview && (
          <div>
            <h2>Image Preview</h2>

            <img
              src={preview}
              alt="Uploaded plant"
              width="300"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!image || loading}
        >
          {loading
            ? "Identifying Plant..."
            : "Identify Plant"}
        </button>
      </form>

      {loading && (
        <p>
          AI is identifying your plant.
          Please wait...
        </p>
      )}

      {error && <p>{error}</p>}

      {result && (
        <section>
          <h2>Identification Result</h2>

          <h3>{result.commonName}</h3>

          <p>
            Scientific Name: {result.scientificName}
          </p>

          <p>
            AI Confidence: {result.confidence}%
          </p>

          <p>
            AI identification is a prediction.
            Please check the result before saving.
          </p>

          {result.plant ? (
            <>
              {result.plant.image && (
                <img
                  src={result.plant.image}
                  alt={result.plant.commonName}
                  width="300"
                />
              )}

              <h2>About This Plant</h2>

              <p>
                {result.plant.description ||
                  "No description available"}
              </p>

              <p>
                Category: {result.plant.category}
              </p>

              <h2>Plant Care</h2>

              <p>
                Watering: {result.plant.watering}
              </p>

              <p>
                Sunlight: {result.plant.sunlight}
              </p>

              <p>
                Soil: {result.plant.soil}
              </p>

              <Link
                to={`/plants/${result.plant.externalId}`}
              >
                View Plant Details
              </Link>

              <AddToGarden
                key={result.plant.externalId}
                externalId={result.plant.externalId}
              />
            </>
          ) : (
            <div>
              <p>{result.message}</p>

              <Link to="/plants">
                Explore Other Plants
              </Link>
            </div>
          )}
        </section>
      )}

      <p>
        Powered by{" "}
        <a
          href="https://my.plantnet.org/"
          target="_blank"
          rel="noreferrer"
        >
          Pl@ntNet
        </a>
      </p>
    </main>
  );
}

export default IdentifyPlant;