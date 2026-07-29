const asyncHandler = require("../../utils/asyncHandler");
const service = require("./parkingSlot.service");
const {
  createSlotSchema,
  updateSlotSchema,
} = require("./parkingSlot.validation");

exports.createSlot = asyncHandler(async (req, res) => {
  const data = createSlotSchema.parse(req.body);

  const slot = await service.createSlot(data);

  res.status(201).json({
    success: true,
    data: slot,
  });
});

exports.getAllSlots = asyncHandler(async (req, res) => {
  const slots = await service.getAllSlots();

  res.json({
    success: true,
    data: slots,
  });
});

exports.getSlot = asyncHandler(async (req, res) => {
  const slot = await service.getSlot(req.params.id);

  res.json({
    success: true,
    data: slot,
  });
});

exports.updateSlot = asyncHandler(async (req, res) => {
  const data = updateSlotSchema.parse(req.body);

  const slot = await service.updateSlot(req.params.id, data);

  res.json({
    success: true,
    data: slot,
  });
});

exports.deleteSlot = asyncHandler(async (req, res) => {
  await service.deleteSlot(req.params.id);

  res.json({
    success: true,
    message: "Slot deleted successfully",
  });
});