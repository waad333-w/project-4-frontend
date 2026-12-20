import api from "./api";

async function getGardenPlants() {
  const response = await api.get("/garden");

  return response.data;
}

async function getGardenPlant(id) {
  const response = await api.get(`/garden/${id}`);

  return response.data;
}

async function addGardenPlant(formData) {
  const response = await api.post("/garden", formData);

  return response.data;
}

async function updateGardenPlant(id, formData) {
  const response = await api.put(`/garden/${id}`, formData);

  return response.data;
}

async function deleteGardenPlant(id) {
  const response = await api.delete(`/garden/${id}`);

  return response.data;
}

export {
  getGardenPlants,
  getGardenPlant,
  addGardenPlant,
  updateGardenPlant,
  deleteGardenPlant,
};
