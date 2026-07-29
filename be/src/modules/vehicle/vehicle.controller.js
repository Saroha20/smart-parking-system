const asyncHandler = require("../../utils/asyncHandler");
const service = require("./vehicle.service");
const {
  createVehicleSchema,
  updateVehicleSchema,
} = require("./vehicle.validation");

exports.createVehicle = asyncHandler(async (req, res) => {
  const data = createVehicleSchema.parse(req.body);

  const vehicle = await service.createVehicle(data);

  res.status(201).json({
    success: true,
    data: vehicle,
  });
});

exports.getAllVehicles = asyncHandler(async (req, res) => {
  const vehicles = await service.getAllVehicles();

  res.json({
    success: true,
    data: vehicles,
  });
});

exports.getVehicle = asyncHandler(async (req, res) => {
  const vehicle = await service.getVehicle(req.params.id);

  res.json({
    success: true,
    data: vehicle,
  });
});

exports.updateVehicle = asyncHandler(async (req, res) => {
  const data = updateVehicleSchema.parse(req.body);

  const vehicle = await service.updateVehicle(req.params.id, data);

  res.json({
    success: true,
    data: vehicle,
  });
});

exports.deleteVehicle = asyncHandler(async (req, res) => {
  await service.deleteVehicle(req.params.id);

  res.json({
    success: true,
    message: "Vehicle deleted successfully",
  });
});