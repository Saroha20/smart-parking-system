import api from "./axios";

// Get All Pricing
export const getAllPricing = async () => {
  const response = await api.get("/pricing");
  return response.data.data;
};

// Get Single Pricing
export const getPricing = async (id) => {
  const response = await api.get(`/pricing/${id}`);
  return response.data.data;
};

// Create Pricing
export const createPricing = async (data) => {
  const response = await api.post("/pricing", data);
  return response.data.data;
};

// Update Pricing
export const updatePricing = async (id, data) => {
  const response = await api.put(`/pricing/${id}`, data);
  return response.data.data;
};

// Delete Pricing
export const deletePricing = async (id) => {
  const response = await api.delete(`/pricing/${id}`);
  return response.data.data;
};