import { useState, useEffect } from "react";
import { getPlants } from "../services/plantService";
import PlantCard from "../components/PlantCard";
import Pagination from "../components/Pagination";

function ExplorePlants() {
  const [plants, setPlants] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    async function fetchPlants() {
      try {
        const data = await getPlants(page, search, category);

        setPlants(data.plants);
        setLastPage(data.lastPage);
      } catch (err) {
        console.log(err);
      }
    }

    fetchPlants();
  }, [page, search, category]);

  function handleSearch(event) {
    event.preventDefault();
    setSearch(searchInput.trim());
    setPage(1);
  }

  function handleClearSearch() {
    setSearchInput("");
    setSearch("");
    setPage(1);
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value);
    setPage(1);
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
          onChange={handleCategoryChange}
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

      {plants.length > 0 && (
        <Pagination
          page={page}
          lastPage={lastPage}
          setPage={setPage}
        />
      )}
    </main>
  );
}

export default ExplorePlants;