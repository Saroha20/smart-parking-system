import api from "./axios";

// Get All Parking Slots
export const getAllSlots = async () => {
  const response = await api.get("/parking-slots");
  return response.data.data;
};

// Get Single Parking Slot
export const getSlot = async (id) => {
  const response = await api.get(`/parking-slots/${id}`);
  return response.data.data;
};

// Create Parking Slot
export const createSlot = async (data) => {
  const response = await api.post("/parking-slots", data);
  return response.data.data;
};

// Update Parking Slot
export const updateSlot = async (id, data) => {
  const response = await api.put(`/parking-slots/${id}`, data);
  return response.data.data;
};

// Delete Parking Slot
export const deleteSlot = async (id) => {
  const response = await api.delete(`/parking-slots/${id}`);
  return response.data.data;
};