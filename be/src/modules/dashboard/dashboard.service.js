const repository = require("./dashboard.repository");

const getDashboard = async () => {
  return repository.getDashboardStats();
};

const getRevenueAnalytics = async () => {
  return repository.getRevenueAnalytics();
};

module.exports = {
  getDashboard,
  getRevenueAnalytics,
};