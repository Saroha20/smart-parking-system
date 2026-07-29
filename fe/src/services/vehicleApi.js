import api from "./axios";

// Get All Vehicles
export const getAllVehicles = async () => {
  const response = await api.get("/vehicles");
  return response.data.data;
};

// Get Single Vehicle
export const getVehicle = async (id) => {
  const response = await api.get(`/vehicles/${id}`);
  return response.data.data;
};

// Create Vehicle
export const createVehicle = async (data) => {
  const response = await api.post("/vehicles", data);
  return response.data.data;
};

// Update Vehicle
export const updateVehicle = async (id, data) => {
  const response = await api.put(`/vehicles/${id}`, data);
  return response.data.data;
};

// Delete Vehicle
export const deleteVehicle = async (id) => {
  const response = await api.delete(`/vehicles/${id}`);
  return response.data.data;
};