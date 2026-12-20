import { useState, useEffect } from "react";
import { getPlants } from "../services/plantService";
import PlantCard from "../components/PlantCard";

function ExplorePlants() {
  const [plants, setPlants] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    async function fetchPlants() {
      try {
        const data = await getPlants(1, search, category);

        setPlants(data.plants);
      } catch (err) {
        console.log(err);
      }
    }

    fetchPlants();
  }, [search, category]);

  function handleSearch(event) {
    event.preventDefault();
    setSearch(searchInput.trim());
  }

  function handleClearSearch() {
    setSearchInput("");
    setSearch("");
  }

  return (
    <main>
      <h1>Explore Plants</h1>

      <p>Discover different plants and their care information.</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search plants..."
          aria-label="Search plants"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <button type="submit">Search</button>

        <button type="button" onClick={handleClearSearch}>
          Clear
        </button>
      </form>

      <div>
        <label htmlFor="category">Filter Plants: </label>

        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">All Plants</option>
          <option value="Indoor">Indoor</option>
          <option value="Outdoor">Outdoor</option>
          <option value="Edible">Edible</option>
          <option value="Annual">Annual</option>
          <option value="Perennial">Perennial</option>
        </select>
      </div>

      <section>
        {plants.map((plant) => (
          <PlantCard
            key={plant.externalId}
            plant={plant}
          />
        ))}
      </section>
    </main>
  );
}

export default ExplorePlants;