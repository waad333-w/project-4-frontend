import api from "./api";

async function identifyPlant(image) {
  const formData = new FormData();

  formData.append("image", image);

  const response = await api.post(
    "/identify",
    formData
  );

  return response.data;
}

export { identifyPlant };