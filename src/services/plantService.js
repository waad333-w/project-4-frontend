import api from "./api";

async function getPlants(page = 1, search = "", category = "") {
  const response = await api.get("/plants", {
    params: {
      page,
      search,
      category,
    },
  });

  return response.data;
}

async function getPlantDetails(externalId) {
  const response = await api.get(`/plants/${externalId}`);

  return response.data;
}

export { getPlants, getPlantDetails };