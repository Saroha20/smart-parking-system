const asyncHandler = require("../../utils/asyncHandler");
const service = require("./parkingSession.service");

const {
  vehicleEntrySchema,
  vehicleExitSchema,
} = require("./parkingSession.validation");

exports.vehicleEntry = asyncHandler(async (req, res) => {
  const data = vehicleEntrySchema.parse(req.body);

  const session = await service.vehicleEntry(data);

  res.status(201).json({
    success: true,
    message: "Vehicle Entered Successfully",
    data: session,
  });
});

exports.vehicleExit = asyncHandler(async (req, res) => {
  const data = vehicleExitSchema.parse(req.body);

  const session = await service.vehicleExit(data);

  res.status(200).json({
    success: true,
    message: "Vehicle Exited Successfully",
    data: session,
  });
});

exports.getActiveSessions = asyncHandler(async (req, res) => {
  const sessions = await service.getActiveSessions();

  res.status(200).json({
    success: true,
    message: "Active sessions fetched successfully",
    data: sessions,
  });
});

exports.getAllSessions = asyncHandler(async (req, res) => {
  const sessions = await service.getAllSessions();

  res.status(200).json({
    success: true,
    message: "Sessions fetched successfully",
    data: sessions,
  });
});

exports.getSession = asyncHandler(async (req, res) => {
  const session = await service.getSession(req.params.id);

  res.status(200).json({
    success: true,
    message: "Session fetched successfully",
    data: session,
  });
});