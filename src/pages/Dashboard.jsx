import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getGardenPlants } from "../services/gardenService";
import GardenPlantCard from "../components/GardenPlantCard";

function Dashboard({ user }) {
  const [gardenPlants, setGardenPlants] = useState([]);

  useEffect(() => {
    async function fetchGardenPlants() {
      try {
        const data = await getGardenPlants();

        setGardenPlants(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchGardenPlants();
  }, []);

  return (
    <div>
      <h1>Welcome {user.username}</h1>

      <h2>My Garden</h2>

      <p>Manage your personal plant collection.</p>

      {gardenPlants.length === 0 ? (
        <section>
          <h3>Your garden is empty</h3>

          <p>
            Start exploring plants and add your favorites
            to your personal garden.
          </p>

          <Link to="/plants">Explore Plants</Link>
        </section>
      ) : (
        <section>
          {gardenPlants.map((gardenPlant) => (
            <GardenPlantCard
              key={gardenPlant._id}
              gardenPlant={gardenPlant}
            />
          ))}
        </section>
      )}
    </div>
  );
}

export default Dashboard;