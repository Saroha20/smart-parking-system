import api from "./axios";

// Vehicle Entry
export const vehicleEntry = async (data) => {
  const response = await api.post("/parking-sessions/entry", data);
  return response.data.data;
};

// Vehicle Exit
export const vehicleExit = async (data) => {
  const response = await api.post("/parking-sessions/exit", data);
  return response.data.data;
};

// Active Sessions
export const getActiveSessions = async () => {
  const response = await api.get("/parking-sessions/active");
  return response.data.data;
};

// All Sessions
export const getAllSessions = async () => {
  const response = await api.get("/parking-sessions");
  return response.data.data;
};

// Session Details
export const getSession = async (id) => {
  const response = await api.get(`/parking-sessions/${id}`);
  return response.data.data;
};