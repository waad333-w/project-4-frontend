import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/SigninPage";
import Dashboard from "./pages/Dashboard";
import MyGarden from "./pages/MyGarden";
import ExplorePlants from "./pages/ExplorePlants";
import GardenPlantDetails from "./pages/GardenPlantDetails";
import EditGardenPlant from "./pages/EditGardenPlant";
import PlantDetails from "./pages/PlantDetails";

import { logout } from "./services/authService";

function App() {
  function  getUserFromToken (){
    const token = localStorage.getItem("token");

    if (!token) return null;

    return JSON.parse(atob(token.split(".")[1]));
  };


  const [user, setUser] = useState(getUserFromToken());

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <div>
      <Navbar user={user} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage setUser={setUser} />} />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} /> : <Navigate to="/sign-in" />}
        />
        <Route path="/my-garden"element={user ? <MyGarden /> : <Navigate to="/sign-in" />
  }
/>
        <Route path="/plants" element={<ExplorePlants />} />
<<<<<<< HEAD
        
=======
        <Route path="/plants/:externalId"element={<PlantDetails />}/>
        <Route path="*" element={<h1>Page Not Found</h1>} />
>>>>>>> cae4948f24b2712b819f53e6b8a3f918be7785d9

        <Route path="/garden/:id" element={user ? <GardenPlantDetails /> : <Navigate to="/sign-in" />
  }
/>
       <Route path="/garden/:id/edit" element={ user ? <EditGardenPlant /> : <Navigate to="/sign-in" />
  }
/>

 <Route path="*" element={<h1>Page Not Found</h1>} />


      </Routes>
    </div>
  );
}

export default App;
