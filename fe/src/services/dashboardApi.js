import api from "./axios";


export const getDashboard = async () => {
  const response = await api.get("/dashboard");
  return response.data.data;
};

export const getRevenueAnalytics = async () => {
  const response = await api.get("/dashboard/revenue");
  return response.data.data;
};

// Future Analytics APIs
export const getOccupancyAnalytics = async () => {
  const response = await api.get("/dashboard/occupancy");
  return response.data.data;
};

export const getVehicleTypeAnalytics = async () => {
  const response = await api.get("/dashboard/vehicle-types");
  return response.data.data;
};

export const getRecentSessions = async () => {
  const response = await api.get("/dashboard/recent");
  return response.data.data;
};

export const getWeeklyRevenue = async () => {
  const response = await api.get("/dashboard/weekly");
  return response.data.data;
};

export const getMonthlyRevenue = async () => {
  const response = await api.get("/dashboard/monthly");
  return response.data.data;
};