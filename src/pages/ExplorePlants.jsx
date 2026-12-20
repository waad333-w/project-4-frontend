import { useState, useEffect } from "react";
import { getPlants } from "../services/plantService";
import PlantCard from "../components/PlantCard";

function ExplorePlants() {
  const [plants, setPlants] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchPlants() {
      try {
        const data = await getPlants(1, search);

        setPlants(data.plants);
      } catch (err) {
        console.log(err);
      }
    }

    fetchPlants();
  }, [search]);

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