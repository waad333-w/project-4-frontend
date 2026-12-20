import { useState, useEffect } from "react";
import { getPlants } from "../services/plantService";
import PlantCard from "../components/PlantCard";

function ExplorePlants() {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    async function fetchPlants() {
      try {
        const data = await getPlants();

        setPlants(data.plants);
      } catch (err) {
        console.log(err);
      }
    }

    fetchPlants();
  }, []);

  return (
    <main>
      <h1>Explore Plants</h1>

      <p>Discover different plants and their care information.</p>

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