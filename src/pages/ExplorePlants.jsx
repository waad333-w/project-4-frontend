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
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchPlants() {
      try {
        setLoading(true);
        setError("");

        const data = await getPlants(page, search, category);

        if (active) {
          setPlants(data.plants);
          setLastPage(data.lastPage);
          setTotal(data.total);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Unable to load plants. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchPlants();

    return () => {
      active = false;
    };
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
    <main className="explore-page">
      <h1>Explore Plants</h1>
      <p>Discover different plants and their care information.</p>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search plants..."
          aria-label="Search plants"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />
        <button type="submit">Search</button>
        <button type="button" onClick={handleClearSearch}>Clear</button>
      </form>

      <div className="filter-controls">
        <label htmlFor="category">Filter Plants:</label>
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

      {loading && <p className="loading-message">Loading plants...</p>}

      {!loading && error && <p className="error">{error}</p>}

      {!loading && !error && plants.length === 0 && (
        <p className="empty-garden">No plants found. Try another search or filter.</p>
      )}

      {!loading && !error && plants.length > 0 && (
        <>
          <p>{total} plants found</p>
          <section className="plant-grid">
            {plants.map((plant) => (
              <PlantCard key={plant.externalId} plant={plant} />
            ))}
          </section>
          <Pagination page={page} lastPage={lastPage} setPage={setPage} />
        </>
      )}
    </main>
  );
}

export default ExplorePlants;