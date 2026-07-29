const asyncHandler = require("../../utils/asyncHandler");
const service = require("./dashboard.service");

exports.getDashboard = asyncHandler(async (req, res) => {
  const dashboard = await service.getDashboard();

  res.status(200).json({
    success: true,
    message: "Dashboard fetched successfully",
    data: dashboard,
  });
});

exports.getRevenueAnalytics = asyncHandler(async (req, res) => {
  const revenue = await service.getRevenueAnalytics();

  res.status(200).json({
    success: true,
    message: "Revenue analytics fetched successfully",
    data: revenue,
  });
});